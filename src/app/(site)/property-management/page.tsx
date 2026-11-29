import Link from 'next/link'
import { Arrow, Icon } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { rich } from '@/components/Rich'
import { CtaCard, Faq, JHead, n2, PageHero, tint } from '@/components/ui'
import { getPage, getProperties, getSettings, resolveFaq } from '@/lib/content'
import { abs, breadcrumbLd, faqLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('property')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/property-management', image: p.hero.image })
}

const TINTS = ['peach', 'sage', 'butter']

export default async function PropertyPage() {
  const [settings, p, properties] = await Promise.all([getSettings(), getPage('property'), getProperties()])
  const faq = resolveFaq(p.faq.items, settings)
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Property Operations & Management',
    serviceType: 'Short-stay property management',
    description: p.seo.description,
    url: abs('/property-management'),
    provider: { '@id': `${abs('/')}#organization` },
    areaServed: settings.serviceArea || undefined,
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'What we take care of', itemListElement: p.handle.items.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.title } })) },
  }

  return (
    <>
      <PageHero
        label="Property Operations and Management"
        sh
        crumb={p.hero.crumb}
        title={p.hero.title}
        lede={p.hero.lede}
        actions={
          <div className="pm-acts">
            <Link className="btn" href="/contact?route=prop#ct-form">
              {p.hero.ctaLabel} <Arrow />
            </Link>
            <a className="btn light" href="#how">
              {p.hero.secondaryLabel}
            </a>
          </div>
        }
        image={p.hero.image}
      />

      <section className="sec wrap" aria-label={p.types.eyebrow}>
        <JHead eyebrow={p.types.eyebrow} heading={p.types.heading} />
        <div className="cr4 cr5">
          {p.types.items.map((t, i) => (
            <div key={t.title} className="cr fade">
              <Pic img={t.image} sizes="(max-width: 720px) 50vw, 20vw" decorative />
              <span className="cr-n">{n2(i)}</span>
              <span className="cr-t">
                <b>{t.title}</b>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label={p.handle.eyebrow}>
        <JHead eyebrow={p.handle.eyebrow} heading={p.handle.heading} side={<span className="j-note">{p.handle.note}</span>} />
        <ul className="rs">
          {p.handle.items.map((h, i) => (
            <li key={h.title} className="fade">
              <span className="rs-i">
                <Icon name={h.icon} />
              </span>
              <b>{h.title}</b>
              <span className="rs-n">{n2(i)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-label="Your role">
        <JHead eyebrow={p.roles.eyebrow} heading={p.roles.heading} />
        <div className="yu">
          <div className="yu-c you fade">
            <span className="yu-l">{p.roles.youLabel}</span>
            <h3>{rich(p.roles.youHeading)}</h3>
            <ul>
              {p.roles.you.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="yu-c us fade">
            <span className="yu-l">{p.roles.usLabel}</span>
            <h3>{rich(p.roles.usHeading)}</h3>
            <ul>
              {p.roles.us.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-label={p.steps.eyebrow} id="how">
        <JHead eyebrow={p.steps.eyebrow} heading={p.steps.heading} />
        <ol className="flow">
          {p.steps.items.map((st, i) => (
            <li key={st.title} className="fade">
              <span className="fl-n">Step {i + 1}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec wrap" aria-label={p.outcomes.eyebrow}>
        <JHead eyebrow={p.outcomes.eyebrow} heading={p.outcomes.heading} />
        <div className="wy wy3">
          {p.outcomes.items.map((o, i) => (
            <div key={o.title} className="wy-c fade" style={{ ['--t' as string]: tint(TINTS[i % 3]) }}>
              <span className="oc-i">
                <Icon name={o.icon} />
              </span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {properties.length > 0 && (
        <section className="sec wrap" aria-label="Properties">
          <JHead eyebrow={p.properties.eyebrow} heading={p.properties.heading} />
          <div className="wk">
            {properties.map((pr, i) => {
              const slot = pr.placeholder ? 'slot' : undefined
              const inner = (
                <>
                  <span className="wk-ph">
                    <Pic img={pr.image} sizes="(max-width: 720px) 100vw, 33vw" alt={pr.placeholder ? '' : pr.name} />
                    <span className="wk-tag">{pr.type}</span>
                  </span>
                  <b className={slot}>{pr.name}</b>
                  <small className={slot}>{[pr.location, pr.sleeps].filter(Boolean).join(' · ')}</small>
                </>
              )
              return pr.url ? (
                <a key={i} className="wk-c fade" href={pr.url} target="_blank" rel="noopener">
                  {inner}
                </a>
              ) : (
                <div key={i} className="wk-c fade">
                  {inner}
                </div>
              )
            })}
          </div>
        </section>
      )}

      <Faq eyebrow={p.faq.eyebrow} heading={p.faq.heading} askLabel={p.faq.askLabel} items={faq} askHref="/contact?route=prop#ct-form" />
      <CtaCard settings={settings} />
      <JsonLd data={[serviceLd, breadcrumbLd([{ name: 'Property management', path: '/property-management' }]), faqLd(faq)]} />
    </>
  )
}
