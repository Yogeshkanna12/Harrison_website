/**
 * Single source of truth for Harrison's business content.
 *
 * EDITABLE PLACEHOLDERS: every field marked `null` below is intentionally empty
 * because the information has not been supplied. Nothing here is invented.
 * - In development, empty placeholders render as dashed "Add in lib/site-config.ts" hints.
 * - In production, empty placeholders are simply omitted (no fabricated filler).
 */

export type ServiceId =
  | 'events'
  | 'networking'
  | 'meetings'
  | 'presentations'
  | 'introductions'
  | 'partnerships'
  | 'market'
  | 'representation';

export const siteConfig = {
  name: 'Harrison',
  brand: 'Harrison — Singapore Business Representation',
  shortBrand: 'Harrison',
  tagline: 'Networking as a Service & Local Business Representation',
  location: 'Singapore',
  headline: 'Your Business. My Network. New Opportunities.',
  subheadline:
    'Helping global businesses build meaningful connections and explore new opportunities in Singapore through professional networking and local business representation.',
  description:
    'Harrison provides international startups and SMEs with local representation and networking support in Singapore — conferences, client meetings, introductions and market exploration — without the cost of a full-time local presence.',

  /** Public URL. Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.example.com). */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),

  /**
   * Direct consultation contacts (supplied by Harrison for publication). Used by the
   * "Book a Consultation" dialog and the Contact section. Calling or emailing only REQUESTS a
   * consultation; it is confirmed once Harrison and the client agree the details.
   */
  consultation: {
    phone: { display: '+65 9187 0500', tel: '+6591870500' },
    email: 'aroharrison2001@gmail.com',
    emailSubject: 'Consultation Request – Business Representation in Singapore',
    /** Pre-filled draft. The visitor reviews, completes and sends it themselves; nothing is sent automatically. */
    emailBody: [
      'Hello Harrison,',
      '',
      'I would like to discuss your business representation and networking services in Singapore.',
      '',
      'My Name:',
      'Company Name:',
      'Business Email:',
      'Service Required:',
      'Business Requirements:',
      'Preferred Consultation Time:',
      '',
      'Thank you.',
    ].join('\n'),
  },

  /** Public contact email shown on the site. NEXT_PUBLIC_CONTACT_EMAIL overrides Harrison's address. */
  publicEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || ('aroharrison2001@gmail.com' as string | null),

  /**
   * External scheduling link (Cal.com, Calendly, Google Appointment Schedules...).
   * When unset, no booking button is shown — the site never invents availability.
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,

  /** LinkedIn profile URL (optional). */
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,

  portrait: {
    /**
     * Harrison's approved professional photograph: a 4:5 crop (head to the chair) of the seated
     * studio portrait on a soft painted backdrop. Built from two supplied copies of the same photo,
     * aligned exactly: the sharper 1024px circle-cropped copy for the centre and the full-frame
     * 400px copy for the corners. No retouching, colour or shape changes; metadata stripped.
     * When replacing the photo, use a NEW filename: the image optimizer and CDNs cache by URL.
     * Set `src` to null to fall back to the monogram frame.
     */
    src: '/images/harrison-studio-classic.jpg' as string | null,
    width: 720,
    height: 900,
    alt: 'Harrison seated in a light blue suit and navy tie, in a studio portrait against a soft painted backdrop',
  },

  about: {
    /** Factual role description derived from the business brief (safe to publish). */
    role: 'Local business representative and networking partner, based in Singapore.',
    /**
     * PLACEHOLDER — Harrison's professional background in his own words
     * (industries, years in Singapore, languages, prior roles). Leave null until supplied.
     */
    background: null as string | null,
    /** PLACEHOLDER — languages spoken, e.g. ['English', 'Mandarin']. */
    languages: null as string[] | null,
    /** PLACEHOLDER — sectors Harrison has genuine experience with. */
    sectors: null as string[] | null,
  },

  markets: {
    primary: {
      name: 'Singapore',
      status: 'Primary market — services available now',
    },
    planned: [
      { name: 'Malaysia', status: 'Planned expansion — not yet offered' },
      { name: 'Indonesia', status: 'Planned expansion — not yet offered' },
    ],
  },
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'markets', label: 'Markets' },
  { id: 'contact', label: 'Contact' },
] as const;

export const services: {
  id: ServiceId;
  title: string;
  summary: string;
  value: string;
}[] = [
  {
    id: 'events',
    title: 'Conference & Exhibition Representation',
    summary: 'Attend Singapore trade shows, conferences and industry events on your behalf.',
    value: 'Be present at the events that matter without flying a team in.',
  },
  {
    id: 'networking',
    title: 'B2B Networking & Lead Generation',
    summary: 'Engage relevant decision-makers and capture qualified contacts with permission.',
    value: 'A pipeline of genuine conversations, not scraped lists.',
  },
  {
    id: 'meetings',
    title: 'Client Meeting Representation',
    summary: 'Represent your company in local meetings within an agreed brief.',
    value: 'A professional, in-person face for your business in Singapore.',
  },
  {
    id: 'presentations',
    title: 'Business Presentations',
    summary: 'Deliver your approved pitch or product presentation to local audiences.',
    value: 'Your message, delivered consistently and in person.',
  },
  {
    id: 'introductions',
    title: 'Strategic Business Introductions',
    summary: 'Connect you with relevant companies, advisors and ecosystem contacts.',
    value: 'Warm introductions that shorten the path to the right people.',
  },
  {
    id: 'partnerships',
    title: 'Partnership Development',
    summary: 'Identify and open conversations with potential distributors and partners.',
    value: 'Early groundwork for partnerships you then negotiate directly.',
  },
  {
    id: 'market',
    title: 'Market Exploration',
    summary: 'Gather on-the-ground insight into demand, competitors and local practice.',
    value: 'Better-informed decisions before you commit to the market.',
  },
  {
    id: 'representation',
    title: 'Local Business Representation',
    summary: 'An ongoing local point of contact for your company in Singapore.',
    value: 'Continuity and presence without hiring a full-time employee.',
  },
];

export const processSteps = [
  {
    title: 'Understand Your Business',
    body: "We start with your business, objectives, target market and requirements — so every conversation in Singapore reflects what you're actually trying to achieve.",
  },
  {
    title: 'Define the Engagement',
    body: 'We agree on the scope of representation, responsibilities and expectations in writing — including which events, meetings and introductions are in scope.',
  },
  {
    title: 'Represent and Connect',
    body: 'Harrison attends the relevant meetings, conferences, exhibitions and networking events, representing your company within the agreed brief.',
  },
  {
    title: 'Report and Recommend',
    body: 'You receive a structured report: relevant contacts (shared with their permission), meeting outcomes, opportunities identified and recommended next steps.',
  },
] as const;

export const engagementNotes = [
  'Pricing is tailored to the scope of each engagement and confirmed before any work begins.',
  'For assignments outside Singapore, travel, accommodation and related expenses are agreed in advance and covered by the client.',
  'Representation creates opportunities; outcomes such as partnerships, sales or revenue are never guaranteed.',
  'Contact details are only collected and shared with the appropriate permissions.',
] as const;
