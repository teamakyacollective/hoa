import Link from 'next/link'
import { ServiceCard } from '@/components/cards'
import { Arrow, ArrowShort, Icon } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { Picker, type PickerTab } from '@/components/Picker'
import { rich } from '@/components/Rich'
import { CtaCard, Faq, JHead, PageHero, Pill, tint } from '@/components/ui'
import { propertyService } from '@/content/collections'
import { getPage, getServices, getSettings, resolveFaq } from '@/lib/content'
import { abs, breadcrumbLd, faqLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('whatWeDo')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/what-we-do', image: p.hero.image })
}

export default async function WhatWeDoPage() {
  const [settings, p, services] = await Promise.all([getSettings(), getPage('whatWeDo'), getServices()])
  const faq = resolveFaq(p.faq.items, settings)

  const tabs: PickerTab[] = p.picker.tabs.map((t) => ({
    ...t,
    services: t.services
      .map((slug) => {
        if (slug === 'property') return { href: propertyService.href, label: 'Property management', title: propertyService.title, image: propertyService.cardImage }
        const s = services.find((x) => x.slug === slug)
        return s ? { href: `/what-we-do/${s.slug}`, label: `Service ${s.number}`, title: s.title, image: s.cardImage } : null
      })
      .filter(Boolean) as PickerTab['services'],
  }))

  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Hospitality consulting services',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: abs(`/what-we-do/${s.slug}`) })),
  }

  return (
    <>
      <PageHero
        label="What we do"
        crumb={p.hero.crumb}
        title={p.hero.title}
        lede={p.hero.lede}
        image={p.hero.image}
        panoClass="wd-pano"
        panoExtra={
          <div className="wd-doors">
            <a href="#services">
              <span>A</span>
              {p.hero.doorA}
              <small>{p.hero.doorANote}</small>
              <em>↓</em>
            </a>
            <a href="#property">
              <span>B</span>
              {p.hero.doorB}
              <em>↓</em>
            </a>
          </div>
        }
      />

      <section className="sec wrap" aria-label="Consulting services" id="services">
        <JHead eyebrow={p.services.eyebrow} heading={p.services.heading} side={<span className="j-note">{p.services.note}</span>} />
        <div className="svg">
          {services.map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label="Core specialism">
        <div className="ft fade">
          <Pic img={p.core.image} sizes="100vw" />
          <div className="ft-in">
            <Pill>{p.core.eyebrow}</Pill>
            <h2>{rich(p.core.heading)}</h2>
            <div className="ft-chips">
              {p.core.chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <p>{p.core.text}</p>
            <Link className="btn light" href="/experiences">
              {p.core.ctaLabel} <ArrowShort />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-label="Find your starting point">
        <JHead eyebrow={p.picker.eyebrow} heading={p.picker.heading} />
        <Picker tabs={tabs} beginLabel={p.picker.beginLabel} moreLabel={p.picker.moreLabel} />
      </section>

      <section className="sec wrap" aria-label="Property operations" id="property">
        <div className="split">
          <div className="split-ph fade">
            <Pic img={p.property.image} />
          </div>
          <div className="split-tx">
            <Pill>{p.property.eyebrow}</Pill>
            <h2>{rich(p.property.heading)}</h2>
            <ul className="pt">
              {p.property.types.map((t) => (
                <li key={t.label}>
                  <span className="pt-i">
                    <Icon name={t.icon} size={22} />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>
            <Link className="btn" href="/property-management">
              {p.property.ctaLabel} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-label={p.ways.eyebrow}>
        <JHead eyebrow={p.ways.eyebrow} heading={p.ways.heading} />
        <div className="eg">
          {p.ways.items.map((w, i) => (
            <div key={w.title} className="eg-c fade" style={{ ['--t' as string]: tint(w.tint) }}>
              <span className="eg-m" aria-label={`Involvement ${i + 1} of ${p.ways.items.length}`}>
                {p.ways.items.map((_, k) => (
                  <i key={k} className={k <= i ? 'f' : undefined}></i>
                ))}
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <span className="eg-b">
                <small>Best for</small>
                {w.bestFor}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Faq eyebrow={p.faq.eyebrow} heading={p.faq.heading} askLabel={p.faq.askLabel} items={faq} />
      <CtaCard settings={settings} />
      <JsonLd data={[breadcrumbLd([{ name: 'What we do', path: '/what-we-do' }]), listLd, faqLd(faq)]} />
    </>
  )
}
