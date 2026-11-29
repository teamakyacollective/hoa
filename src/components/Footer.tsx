import Link from 'next/link'
import type { Settings } from '@/lib/content'
import { contactItems } from './contact'
import { Mark } from './Mark'

type Props = { settings: Settings; services: { slug: string; title: string }[]; legal: { slug: string; title: string }[] }

export function Footer({ settings, services, legal }: Props) {
  const contacts = contactItems(settings, ['email', 'phone', 'instagram', 'linkedin'])
  const year = new Date().getFullYear()
  return (
    <footer className="foot wrap">
      <div className="foot-grid">
        <div>
          <span className="mark">
            <Mark settings={settings} variant="full" />
          </span>
          <p className="say">{settings.footerBlurb}</p>
        </div>
        <div>
          <h4>Consulting</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/what-we-do/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link href="/property-management">Property Management</Link></li>
            <li><Link href="/experiences">Experiences</Link></li>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/journal">Journal</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        {contacts.length > 0 && (
          <div>
            <h4>Contact</h4>
            <ul>
              {contacts.map((c) => (
                <li key={c.kind}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener' : undefined}>
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="word" aria-hidden="true">
        House of <em>Aikyaa</em>
      </div>
      <div className="foot-base">
        <span>
          © {year} {settings.siteName}
        </span>
        {legal.length > 0 && (
          <span>
            {legal.map((l, i) => (
              <span key={l.slug}>
                {i > 0 && ' · '}
                <Link href={`/${l.slug}`}>{l.title}</Link>
              </span>
            ))}
          </span>
        )}
      </div>
    </footer>
  )
}
