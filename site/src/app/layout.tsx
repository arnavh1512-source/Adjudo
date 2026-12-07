import type { Metadata, Viewport } from 'next';
import './globals.css';
import '../styles/chrome.css';
import '../styles/theme-v2.css';
import { Providers } from './providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/content/site';

// Hallmark's render tier reads the stamp from the served CSS; Next strips CSS comments, so the stamp ships in an empty style tag.
const HALLMARK_STAMP = `/* Hallmark · shape: Map / Diagram, from draw 46c5ab · genre: modern-minimal · theme: Coral (deal 1/3, seed clean-corporate-company-adjudo-4083·53aa9f28·2026-11-22·r0) · redesign: full · job: sign up (the waitlist, paid pilots) · draw: 46c5ab\n * hero: Stage (/), Banner (/about), Banner (/solutions/payers), Banner (/solutions/tpas), Banner (/solutions/hospitals), Banner (/healthcare), Banner (/pricing), Banner (/security), Banner (/careers), Banner (/contact), Banner (/legal/privacy); the home hero is the claim played as paperwork on the desk · nav: banner over a retracting bar · footer: colophon block · imagery: the product, built as stationery · signature: the decision letter laid on the hospital bill, Signed pressed into the stock\n * axes: light/grotesk-sans/warm · posture: restrained · contrast: pass · fold: pass · v2.0.0 */`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'AdjudoAI · Audit-grade AI claims adjudication for India', template: '%s · AdjudoAI' },
  description: site.description,
  openGraph: { siteName: 'AdjudoAI', type: 'website', locale: 'en_IN', title: 'AdjudoAI · Every claim decision, cited and signed', description: site.description, url: '/', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AdjudoAI: a claim decision with cited deductions, approved ₹1,12,700, signed' }] },
  twitter: { card: 'summary_large_image', title: 'AdjudoAI · Every claim decision, cited and signed', description: site.description, images: ['/og.png'] },
  icons: { icon: '/icon.svg' },
};

// Organization structured data (schema.org), for search and AI-search engines.
const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AdjudoAI',
  legalName: 'Adjudo AI',
  url: site.url,
  logo: `${site.url}/icon.svg`,
  description: site.description,
  email: site.email.hello,
  sameAs: [site.linkedin],
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
  ],
  founder: [{ '@type': 'Person', name: 'Ashwin Vasani', jobTitle: 'Founder and CEO' }, { '@type': 'Person', name: 'Dr Mahesh Patel', jobTitle: 'Co-founder' }],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: site.email.hello }, { '@type': 'ContactPoint', contactType: 'security', email: site.email.security }],
};

export const viewport: Viewport = { themeColor: '#f7f7f5' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" />
        <style dangerouslySetInnerHTML={{ __html: HALLMARK_STAMP }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
            <filter id="press"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.55" result="mask" /><feComposite in="SourceGraphic" in2="mask" operator="in" result="ink" /><feOffset in="SourceAlpha" dx="0.6" dy="0.8" result="o" /><feComposite in="o" in2="SourceAlpha" operator="out" result="wall" /><feFlood floodColor="currentColor" floodOpacity="0.35" /><feComposite in2="wall" operator="in" result="shade" /><feMerge><feMergeNode in="ink" /><feMergeNode in="shade" /></feMerge></filter>
          </svg>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
