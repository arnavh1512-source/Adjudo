import Link from 'next/link';
import { site, founders } from '@/content/site';

const cols = [
  { title: 'Solutions', links: [{ label: 'Insurers', href: '/solutions/payers' }, { label: 'TPAs', href: '/solutions/tpas' }, { label: 'Hospitals', href: '/solutions/hospitals' }, { label: 'Healthcare', href: '/healthcare' }] },
  { title: 'Product', links: [{ label: 'Copilot', href: '/healthcare#copilot' }, { label: 'Pricing', href: '/pricing' }, { label: 'Security', href: '/security' }] },
  { title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Careers, 8 open roles', href: '/careers' }, { label: 'Contact', href: '/contact' }] },
  { title: 'Write to us', links: [{ label: site.email.hello, href: `mailto:${site.email.hello}` }, { label: site.email.security, href: `mailto:${site.email.security}` }, { label: site.email.privacy, href: `mailto:${site.email.privacy}` }] },
];

/** Closing block, as on the homepage: the big wordmark, four link columns, the legal line. Each page ends with its own call to act above it. */
export function Footer() {
  return (
    <footer className="closing">
      <div className="container">
        <p className="closing__word" aria-hidden="true">adjudoai</p>
        <div className="closing__grid">
          <div className="closing__brand">
            <Link href="/" className="wordmark" aria-label="adjudoai home"><span className="wordmark__mark" aria-hidden="true"><i /><i /><i /><i /></span>adjudoai</Link>
            <b>Every claim decision, cited and signed.</b>
            <p>Founded by {founders.map((f) => f.name).join(' and ')}. Engineering in Pune, ML research in Ahmedabad.</p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} className="closing__col" aria-label={c.title}>
              <h3>{c.title}</h3>
              <ul>{c.links.map((l) => (<li key={l.href}>{l.href.startsWith('mailto:') ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>))}</ul>
            </nav>
          ))}
        </div>
        <div className="closing__legal">
          <span>© 2026 adjudoai</span>
          <Link href="/legal/privacy">Privacy</Link>
          <a href={site.linkedin}>LinkedIn</a>
          <span>Product names and logos are trademarks of their owners</span>
        </div>
      </div>
    </footer>
  );
}
