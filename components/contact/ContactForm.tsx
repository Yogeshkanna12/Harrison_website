'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  LIMITS,
  normalizeContact,
  serviceOptions,
  validateContact,
  type ContactErrors,
  type ContactInput,
  type ContactResponse,
} from '@/lib/contact';
import { Button } from '@/components/ui/Button';

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'error'; message: string; notConfigured?: boolean };

const empty: ContactInput = { name: '', email: '', company: '', service: '', message: '' };

/** Chevron for the native select (inline style: Tailwind does not generate this data-URI class). */
const SELECT_CHEVRON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%23c9a24b' stroke-width='1.5'/%3E%3C/svg%3E")`;

export function ContactForm({ fallbackEmail }: { fallbackEmail: string | null }) {
  const uid = useId();
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === 'success') successRef.current?.focus();
    if (status.kind === 'error') summaryRef.current?.focus();
  }, [status]);

  const fieldId = (k: keyof ContactInput) => `${uid}-${k}`;

  const update = (k: keyof ContactInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateContact(normalizeContact(next)));
  };
  const blur = (k: keyof ContactInput) => {
    setTouched(t => ({ ...t, [k]: true }));
    setErrors(validateContact(normalizeContact(values)));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === 'submitting') return;
    const data = normalizeContact(values);
    const found = validateContact(data);
    setErrors(found);
    setTouched({ name: true, email: true, company: true, service: true, message: true });
    if (Object.keys(found).length) {
      const first = (Object.keys(found) as (keyof ContactInput)[])[0];
      document.getElementById(fieldId(first))?.focus();
      return;
    }

    setStatus({ kind: 'submitting' });
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, website: honeypot, elapsedMs: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => null)) as ContactResponse | null;
      if (res.ok && json?.ok) {
        setStatus({ kind: 'success' });
        setValues(empty);
        setTouched({});
        return;
      }
      if (json && !json.ok && json.code === 'validation') {
        setErrors(json.errors);
        setStatus({ kind: 'error', message: 'Please review the highlighted fields.' });
        return;
      }
      setStatus({
        kind: 'error',
        notConfigured: json?.ok === false && json.code === 'not_configured',
        message:
          json && !json.ok && 'message' in json
            ? json.message
            : 'Your message could not be sent. Please try again in a moment.',
      });
    } catch {
      setStatus({ kind: 'error', message: 'Network error — your message was not sent. Please check your connection and try again.' });
    }
  }

  if (status.kind === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-gold-500/40 bg-obsidian-950 p-8 text-center shadow-[0_30px_60px_-35px_rgba(0,0,0,0.8)] sm:p-12"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-full border border-gold-500 text-gold-400">
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-6 font-display text-3xl font-semibold text-ivory-50">Thank you — your enquiry was sent.</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
          Harrison will review your requirements and reply by email to discuss next steps.
        </p>
        <Button type="button" variant="ghost-light" className="mt-8" onClick={() => setStatus({ kind: 'idle' })}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const submitting = status.kind === 'submitting';
  const describe = (k: keyof ContactInput, hint?: string) =>
    [hint && `${fieldId(k)}-hint`, touched[k] && errors[k] && `${fieldId(k)}-error`].filter(Boolean).join(' ') || undefined;
  const invalid = (k: keyof ContactInput) => !!(touched[k] && errors[k]);

  const inputClass = (k: keyof ContactInput) =>
    `mt-2 block w-full rounded-xl border bg-obsidian-950 px-4 py-3 text-base text-ivory-50 placeholder:text-mist/60 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-4 ${
      invalid(k)
        ? 'border-red-700 focus:border-red-700 focus:ring-red-700/15'
        : 'border-ivory-50/15 hover:border-ivory-50/30 focus:border-gold-500 focus:ring-gold-500/20'
    }`;

  const errorText = (k: keyof ContactInput) =>
    invalid(k) ? (
      <p id={`${fieldId(k)}-error`} className="mt-2 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby={`${uid}-required`}
      className="rounded-2xl border border-ivory-50/10 bg-obsidian-950 p-6 shadow-[0_30px_60px_-35px_rgba(0,0,0,0.8)] sm:p-10"
    >
      <p id={`${uid}-required`} className="text-sm text-mist">
        All fields are required.
      </p>

      {status.kind === 'error' && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 rounded-xl border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-200"
        >
          <p className="font-semibold">{status.notConfigured ? 'Online enquiries are not available yet.' : 'Your message was not sent.'}</p>
          <p className="mt-1">{status.message}</p>
          {fallbackEmail && (
            <p className="mt-2">
              You can also email{' '}
              <a className="font-semibold underline underline-offset-2" href={`mailto:${fallbackEmail}`}>
                {fallbackEmail}
              </a>
              .
            </p>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId('name')} className="text-sm font-semibold text-ivory-50">
            Full name
          </label>
          <input
            id={fieldId('name')}
            name="name"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={values.name}
            onChange={e => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={invalid('name')}
            aria-describedby={describe('name')}
            className={inputClass('name')}
          />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor={fieldId('email')} className="text-sm font-semibold text-ivory-50">
            Business email
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={values.email}
            onChange={e => update('email', e.target.value)}
            onBlur={() => blur('email')}
            aria-invalid={invalid('email')}
            aria-describedby={describe('email')}
            className={inputClass('email')}
          />
          {errorText('email')}
        </div>
        <div>
          <label htmlFor={fieldId('company')} className="text-sm font-semibold text-ivory-50">
            Company name
          </label>
          <input
            id={fieldId('company')}
            name="company"
            autoComplete="organization"
            required
            maxLength={LIMITS.company}
            value={values.company}
            onChange={e => update('company', e.target.value)}
            onBlur={() => blur('company')}
            aria-invalid={invalid('company')}
            aria-describedby={describe('company')}
            className={inputClass('company')}
          />
          {errorText('company')}
        </div>
        <div>
          <label htmlFor={fieldId('service')} className="text-sm font-semibold text-ivory-50">
            Service of interest
          </label>
          <select
            id={fieldId('service')}
            name="service"
            required
            value={values.service}
            onChange={e => update('service', e.target.value)}
            onBlur={() => blur('service')}
            aria-invalid={invalid('service')}
            aria-describedby={describe('service')}
            className={`${inputClass('service')} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
            style={{ backgroundImage: SELECT_CHEVRON }}
          >
            <option value="" disabled>
              Select a service…
            </option>
            {serviceOptions.map(o => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText('service')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={fieldId('message')} className="text-sm font-semibold text-ivory-50">
            Your requirements
          </label>
          <p id={`${fieldId('message')}-hint`} className="mt-1 text-sm text-mist">
            Your goals in Singapore, relevant events or dates, and the kind of contacts you hope to meet.
          </p>
          <textarea
            id={fieldId('message')}
            name="message"
            rows={6}
            required
            maxLength={LIMITS.message}
            value={values.message}
            onChange={e => update('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={invalid('message')}
            aria-describedby={describe('message', 'hint')}
            className={`${inputClass('message')} resize-y`}
          />
          {errorText('message')}
        </div>
      </div>

      {/* Honeypot (spam protection): hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-mist sm:max-w-xs">
          Your details are used only to respond to this enquiry and are never shared without your permission.
        </p>
        <Button type="submit" variant="gold" disabled={submitting} aria-disabled={submitting} className="sm:min-w-52">
          {submitting ? (
            <>
              <svg viewBox="0 0 24 24" className="size-4 animate-spin" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
                <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              Sending…
            </>
          ) : (
            'Send Enquiry'
          )}
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {submitting ? 'Sending your enquiry…' : ''}
      </p>
    </form>
  );
}
