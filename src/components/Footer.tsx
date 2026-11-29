import Link from 'next/link'
import type { Settings } from '@/lib/content'
import { contactItems } from './contact'
import { NewsletterForm } from './forms'
import { Arrow } from './Icon'
import { Mark } from './Mark'

type Props = { settings: Settings; services: { slug: string; title: string }[]; legal: { slug: string; title: string }[] }

const COMPANY = [
  ['/about', 'About'],
  ['/work', 'Our work'],
  ['/property-management', 'Property Management'],
  ['/experiences', 'Experiences'],
  ['/journal', 'Journal'],
  ['/contact', 'Contact'],
]

export function Footer({ settings, services, legal }: Props) {
  const contacts = contactItems(settings, ['email', 'phone', 'instagram', 'linkedin'])
  const year = new Date().getFullYear()
  return (
    <footer className="foot wrap">
      <div className="fx">
        <div className="fx-top">
          <div className="fx-brand">
            <span className="mark">
              <Mark settings={settings} variant="full" />
            </span>
            <p className="say">{settings.footerBlurb}</p>
          </div>
          <div className="fx-nl">
            <h3>
              Notes from <em>the field</em>
            </h3>
            <p>Occasional ideas on hospitality, experiences and running a better business.</p>
            <NewsletterForm placeholder="Your email address" buttonLabel="Subscribe" source="footer" />
          </div>
        </div>

        <div className="fx-links">
          <nav aria-label="Consulting services" className="fx-col fx-svc" data-live="/what-we-do">
            <h4>Consulting</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/what-we-do/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company" className="fx-col">
            <h4>Company</h4>
            <ul>
              {COMPANY.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          {contacts.length > 0 && (
            <div className="fx-col fx-ct">
              <h4>Get in touch</h4>
              <ul>
                {contacts.map((c) => (
                  <li key={c.kind}>
                    <small>{c.label}</small>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener' : undefined}>
                        {c.value}
                      </a>
                    ) : (
                      <span>{c.value}</span>
                    )}
                  </li>
                ))}
              </ul>
              <Link className="fx-go" href="/contact">
                Start a conversation <Arrow />
              </Link>
            </div>
          )}
        </div>

        <div className="fx-base">
          <span>
            © {year} {settings.siteName}. All rights reserved.
          </span>
          {legal.length > 0 && (
            <span className="fx-legal">
              {legal.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`}>
                  {l.title}
                </Link>
              ))}
            </span>
          )}
          <a className="fx-up" href="#">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
