import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { RevealObserver } from '@/components/RevealObserver';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const title = `${siteConfig.name} | Local Business Representation & Networking in Singapore`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.brand,
  keywords: [
    'Singapore business representative',
    'Networking as a Service',
    'local business representation Singapore',
    'conference representation Singapore',
    'B2B networking Singapore',
    'Singapore market entry',
    'business introductions Singapore',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: '/',
    siteName: siteConfig.brand,
    title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'light',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.brand,
  description: siteConfig.description,
  url: siteConfig.url,
  areaServed: { '@type': 'Country', name: 'Singapore' },
  address: { '@type': 'PostalAddress', addressCountry: 'SG' },
  founder: { '@type': 'Person', name: siteConfig.name },
  telephone: siteConfig.consultation.phone.tel,
  ...(siteConfig.publicEmail ? { email: siteConfig.publicEmail } : {}),
  ...(siteConfig.linkedinUrl ? { sameAs: [siteConfig.linkedinUrl] } : {}),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-SG" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-obsidian-950 focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        <RevealObserver />
        <Analytics />
        <script
          type="application/ld+json"
          // Static, server-generated JSON (no user input) — escape "<" defensively.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
