import { escapeHtml, normalizeContact, serviceOptions, validateContact, type ContactResponse } from '@/lib/contact';

/**
 * POST /api/contact — consultation enquiries.
 *
 * Delivery provider: Resend (https://resend.com) via its HTTPS API — no SDK dependency.
 * Required server-side environment variables (never exposed to the browser):
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    Inbox that receives enquiries (Harrison's business email)
 *   CONTACT_FROM_EMAIL  Verified sender, e.g. "Website Enquiries <enquiries@your-domain.com>"
 *
 * If any are missing the endpoint answers 503 `not_configured` and the UI says so honestly —
 * it never reports success unless the provider accepted the message.
 */

const json = (body: ContactResponse, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const MAX_BODY_BYTES = 16_000;
const MIN_FILL_MS = 2_500;

// Best-effort in-memory rate limit (per server instance). For strict limits across all
// serverless instances, swap this for a shared store such as Upstash Redis / Vercel KV.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) {
    for (const [key, times] of hits) if (times.every(t => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return json({ ok: false, code: 'bad_request', message: 'Unsupported request format.' }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, code: 'bad_request', message: 'Your message is too long.' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, code: 'bad_request', message: 'Invalid request.' }, 400);
  }

  // Spam protection: honeypot field + minimum time to fill the form.
  const elapsed = Number(body.elapsedMs);
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ ok: false, code: 'bad_request', message: 'Your message could not be processed.' }, 400);
  }
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json({ ok: false, code: 'bad_request', message: 'Please take a moment to review your message, then try again.' }, 400);
  }

  const now = Date.now();
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(ip, now)) {
    return json({ ok: false, code: 'rate_limited', message: 'Too many enquiries from this connection. Please try again later.' }, 429);
  }

  const input = normalizeContact(body);
  const errors = validateContact(input);
  if (Object.keys(errors).length) return json({ ok: false, code: 'validation', errors }, 422);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.warn('[contact] Enquiry not delivered: RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not configured.');
    return json(
      {
        ok: false,
        code: 'not_configured',
        message: 'The enquiry service has not been connected yet, so your message was not sent.',
      },
      503
    );
  }

  const serviceLabel = serviceOptions.find(o => o.value === input.service)?.label ?? input.service;
  const rows: [string, string][] = [
    ['Name', input.name],
    ['Email', input.email],
    ['Company', input.company],
    ['Service', serviceLabel],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${input.message}`;
  const html = `<h2 style="font-family:Georgia,serif;color:#161412">New consultation enquiry</h2>
<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${rows.map(([k, v]) => `<tr><th align="left" style="color:#8a6a2c">${k}</th><td>${escapeHtml(v)}</td></tr>`).join('\n')}
</table>
<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Consultation enquiry — ${input.company} (${serviceLabel})`.slice(0, 200),
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[contact] Email provider rejected the message (HTTP ${res.status}).`);
      return json({ ok: false, code: 'delivery_failed', message: 'Your message could not be delivered. Please try again later.' }, 502);
    }
  } catch (error) {
    console.error('[contact] Email provider request failed.', error instanceof Error ? error.name : 'unknown');
    return json({ ok: false, code: 'delivery_failed', message: 'Your message could not be delivered. Please try again later.' }, 502);
  }

  return json({ ok: true }, 200);
}
