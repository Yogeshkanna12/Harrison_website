import { services } from './site-config';

/** Shared between the client form and the /api/contact route handler. */

export const serviceOptions = [
  ...services.map(s => ({ value: s.id as string, label: s.title })),
  { value: 'not-sure', label: 'Not sure yet — let’s discuss' },
];

export const LIMITS = {
  name: 100,
  email: 254,
  company: 120,
  message: 4000,
  messageMin: 20,
} as const;

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

// Pragmatic email check (RFC-complete validation is neither possible nor useful client-side).
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

// Strip control characters (except newlines/tabs in the message) to prevent header/log injection.
const clean = (value: unknown, allowNewlines = false) =>
  String(value ?? '')
    .replace(allowNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '')
    .trim();

export function normalizeContact(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name),
    email: clean(raw.email).toLowerCase(),
    company: clean(raw.company),
    service: clean(raw.service),
    message: clean(raw.message, true),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name) errors.name = 'Please enter your name.';
  else if (input.name.length > LIMITS.name) errors.name = `Please keep this under ${LIMITS.name} characters.`;

  if (!input.email) errors.email = 'Please enter your business email.';
  else if (input.email.length > LIMITS.email || !EMAIL_RE.test(input.email))
    errors.email = 'Please enter a valid email address, e.g. name@company.com.';

  if (!input.company) errors.company = 'Please enter your company name.';
  else if (input.company.length > LIMITS.company) errors.company = `Please keep this under ${LIMITS.company} characters.`;

  if (!input.service) errors.service = 'Please choose the service you are interested in.';
  else if (!serviceOptions.some(o => o.value === input.service)) errors.service = 'Please choose a service from the list.';

  if (!input.message) errors.message = 'Please tell us a little about your requirements.';
  else if (input.message.length < LIMITS.messageMin)
    errors.message = `Please add a little more detail (at least ${LIMITS.messageMin} characters).`;
  else if (input.message.length > LIMITS.message) errors.message = `Please keep this under ${LIMITS.message} characters.`;

  return errors;
}

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

/** API response contract. */
export type ContactResponse =
  | { ok: true }
  | { ok: false; code: 'validation'; errors: ContactErrors }
  | { ok: false; code: 'not_configured' | 'rate_limited' | 'delivery_failed' | 'bad_request'; message: string };
