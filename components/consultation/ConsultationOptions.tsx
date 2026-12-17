'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

const { phone, email, emailSubject, emailBody } = siteConfig.consultation;
const enc = encodeURIComponent; // RFC 3986: '@' → %40, '–' → %E2%80%93, line breaks → %0A
export const CALL_HREF = `tel:${phone.tel}`;
/** Gmail web compose window (opens in a new tab); the visitor reviews and sends the draft. */
export const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(email)}&su=${enc(emailSubject)}&body=${enc(emailBody)}`;
/** Same draft for the visitor's default email app (Outlook, Apple Mail…), offered as a secondary link. */
export const MAILTO_HREF = `mailto:${email}?subject=${enc(emailSubject)}&body=${enc(emailBody)}`;

const PhoneIcon = ({ className = 'size-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      d="M6.6 3.5h2.6l1.4 4.1-2 1.3a12 12 0 0 0 6.5 6.5l1.3-2 4.1 1.4v2.6a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = ({ className = 'size-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Copies text, with a fallback for browsers/contexts without the async Clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(value);
    setState(ok ? 'copied' : 'failed');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ivory-50/15 px-3 text-xs font-semibold text-mist transition-colors duration-300 hover:border-gold-400 hover:text-gold-300"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
          {state === 'copied' ? (
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </>
          )}
        </svg>
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Press Ctrl/⌘ + C' : label}
      </button>
      <span className="sr-only" role="status">
        {state === 'copied' ? `${value} copied to clipboard` : ''}
      </span>
    </>
  );
}

function OptionCard({
  icon,
  eyebrow,
  title,
  value,
  valueClassName = 'text-[1.65rem] sm:text-3xl',
  body,
  action,
  copy,
  footnote,
  headingLevel: H,
}: {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  value: ReactNode;
  valueClassName?: string;
  body: string;
  action: ReactNode;
  copy: ReactNode;
  footnote?: ReactNode;
  headingLevel: 'h3' | 'h4';
}) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-gold-500/25 bg-gradient-to-b from-obsidian-800 to-obsidian-950 p-6 transition-[border-color,transform,box-shadow] duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-[0_24px_60px_-30px_rgba(201,162,75,0.45)] motion-reduce:hover:translate-y-0 sm:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-gold-500/35 bg-obsidian-950 text-gold-300 transition-colors duration-500 group-hover:border-gold-400 group-hover:text-gold-300">
          {icon}
        </span>
        <div>
          <p className="eyebrow text-[0.65rem] text-gold-400">{eyebrow}</p>
          <H className="mt-1 font-display text-2xl font-semibold leading-tight text-ivory-50">{title}</H>
        </div>
      </div>
      <p
        className={`mt-6 select-all font-display font-semibold leading-tight tracking-tight text-gold-300 [font-variant-numeric:lining-nums] [overflow-wrap:anywhere] ${valueClassName}`}
      >
        {value}
      </p>
      <p className="mb-7 mt-3 text-sm leading-relaxed text-mist">{body}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3">
        {action}
        {copy}
      </div>
      {footnote}
    </article>
  );
}

/**
 * The two direct ways to request a consultation. Both are plain links (tel: / Gmail compose), so they work
 * without JavaScript; nothing here books, schedules or confirms anything.
 */
export function ConsultationOptions({ headingLevel = 'h3' }: { headingLevel?: 'h3' | 'h4' }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <OptionCard
        headingLevel={headingLevel}
        icon={<PhoneIcon />}
        eyebrow="Option 1 · Phone call"
        title="Book through a phone call"
        value={phone.display}
        body="Prefer speaking directly? Call Harrison to discuss your business requirements, objectives, and consultation needs."
        action={
          <a href={CALL_HREF} className={buttonClass('gold')} aria-label={`Call Harrison on ${phone.display}`}>
            <PhoneIcon className="size-4" />
            Call Harrison
          </a>
        }
        copy={<CopyButton value={phone.display} label="Copy number" />}
      />
      <OptionCard
        headingLevel={headingLevel}
        icon={<MailIcon />}
        eyebrow="Option 2 · Email"
        title="Book through email"
        value={
          <>
            {email.split('@')[0]}@<wbr />
            {email.split('@')[1]}
          </>
        }
        valueClassName="text-[1.35rem] min-[400px]:text-[1.5rem] sm:text-3xl"
        body="Prefer email? Send Harrison your business details, requirements, and objectives. He can follow up regarding your consultation request."
        action={
          <a
            href={GMAIL_COMPOSE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('gold')}
            aria-label={`Email Harrison at ${email} (opens a Gmail draft in a new tab)`}
          >
            <MailIcon className="size-4" />
            Email Harrison
          </a>
        }
        copy={<CopyButton value={email} label="Copy email" />}
        footnote={
          <p className="mt-4 text-xs text-mist">
            Opens a Gmail draft in a new tab. Not using Gmail?{' '}
            <a
              href={MAILTO_HREF}
              className="font-semibold text-ivory-50 underline decoration-gold-500 underline-offset-4 transition-colors hover:text-gold-300"
            >
              Use your email app
            </a>
          </p>
        }
      />
    </div>
  );
}

/** Honest expectation-setting shown with the options. */
export function ConsultationNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-mist ${className}`}>
      Calling or emailing requests a consultation. It is confirmed only once you and Harrison agree the details —
      there is no automatic booking.
    </p>
  );
}
