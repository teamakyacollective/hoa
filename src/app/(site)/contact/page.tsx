import { contactItems } from '@/components/contact'
import { ContactBlock } from '@/components/forms'
import { Icon } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { rich } from '@/components/Rich'
import { Faq, PageHero } from '@/components/ui'
import { getPage, getSettings, resolveFaq } from '@/lib/content'
import { showPlaceholders } from '@/lib/env'
import { abs, breadcrumbLd, faqLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('contact')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/contact' })
}

const KIND_ICON: Record<string, string> = { email: 'mail', phone: 'phone', instagram: 'instagram', city: 'pin' }

export default async function ContactPage() {
  const [settings, p] = await Promise.all([getSettings(), getPage('contact')])
  const faq = resolveFaq(p.faq.items, settings)
  const details = contactItems(settings, ['email', 'phone', 'instagram', 'city'])
  const icons = Object.fromEntries(p.routes.map((r) => [r.icon, <Icon key={r.icon} name={r.icon} />]))
  const response = settings.responseTime || (showPlaceholders ? '[response time]' : '')

  const aside = (
    <aside className="cti">
      {details.length > 0 && (
        <div className="cti-list fade">
          {details.map((d) => {
            const inner = (
              <>
                <span className="cti-i">
                  <Icon name={KIND_ICON[d.kind]} size={20} />
                </span>
                <span>
                  <small>{d.label}</small>
                  <b className={d.placeholder ? 'slot' : undefined}>{d.value}</b>
                </span>
              </>
            )
            return d.href ? (
              <a key={d.kind} href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel={d.href.startsWith('http') ? 'noopener' : undefined}>
                {inner}
              </a>
            ) : (
              <div key={d.kind} className="cti-row">
                {inner}
              </div>
            )
          })}
        </div>
      )}
      <div className="nx fade">
        <small>{p.next.title}</small>
        <ol>
          {p.next.steps.map((s) => (
            <li key={s.title}>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="cti-ph fade">
        <Pic img={p.form.image} sizes="(max-width: 720px) 100vw, 35vw" />
      </div>
    </aside>
  )

  const contactLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${settings.siteName}`,
    url: abs('/contact'),
    about: { '@id': `${abs('/')}#organization` },
  }

  return (
    <>
      <PageHero label="Contact" sh crumb={p.hero.crumb} title={p.hero.title} lede={p.hero.lede} />
      <ContactBlock
        routes={p.routes}
        topics={p.form.topics}
        icons={icons}
        form={{
          eyebrow: p.form.eyebrow,
          heading: rich(p.form.heading),
          buttonLabel: p.form.buttonLabel,
          successMessage: p.form.successMessage,
          note: response ? (
            <>
              We&apos;ll reply within <span className={settings.responseTime ? undefined : 'slot'}>{response}</span>.
            </>
          ) : null,
        }}
        aside={aside}
      />
      <Faq eyebrow={p.faq.eyebrow} heading={p.faq.heading} askLabel={p.faq.askLabel} items={faq} />
      <JsonLd data={[contactLd, breadcrumbLd([{ name: 'Contact', path: '/contact' }]), faqLd(faq)]} />
    </>
  )
}
