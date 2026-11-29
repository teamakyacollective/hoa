import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ServiceCard, WorkCard } from '@/components/cards'
import { Arrow, Icon } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { plain, rich } from '@/components/Rich'
import { CtaCard, JHead, n2, PageHero, Pill, tint } from '@/components/ui'
import { getProjects, getService, getServices, getSettings } from '@/lib/content'
import { showPlaceholders } from '@/lib/env'
import { abs, breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [settings, s] = await Promise.all([getSettings(), getService(slug)])
  if (!s) return {}
  return pageMeta({
    settings,
    title: s.seo.title || s.title,
    description: s.seo.description || `${s.heroLede} ${s.cardBlurb} Hospitality consulting by House of Aikyaa.`,
    path: `/what-we-do/${s.slug}`,
    image: s.heroImage,
  })
}

const OUTCOME_ICONS = ['star5', 'heart', 'growth']
const TINTS = ['peach', 'sage', 'butter']

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [settings, s, services, projects] = await Promise.all([getSettings(), getService(slug), getServices(), getProjects()])
  if (!s) notFound()

  const related = s.related.map((r) => services.find((x) => x.slug === r)).filter(Boolean) as typeof services
  const work = projects.filter((p) => !p.placeholder && p.services.includes(s.slug)).slice(0, 3)
  const workCards = work.length
    ? work.map((p) => ({ p, sub: undefined as string | undefined }))
    : showPlaceholders
      ? s.work.placeholders.map((ph, i) => ({
          p: { ...projects[0], slug: `ph-${i}`, placeholder: true, title: '[Project name]', cardTitle: '[Project name]', tag: ph.tag, cardImage: ph.image, client: '[Client]', location: '[City]' },
          sub: '[Client] · [City]',
        }))
      : []

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    serviceType: s.title,
    description: s.heroLede,
    url: abs(`/what-we-do/${s.slug}`),
    image: abs(s.heroImage.src),
    provider: { '@id': `${abs('/')}#organization` },
    areaServed: settings.serviceArea || undefined,
    audience: { '@type': 'Audience', audienceType: s.audience.items.join(', ') },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: plain(s.included.heading), itemListElement: s.included.items.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })) },
  }

  return (
    <>
      <PageHero
        label={s.title}
        sh
        crumb={
          <>
            <Link href="/what-we-do">What we do</Link> <span className="sh-sep">/</span> Service {s.number}
          </>
        }
        title={s.heroTitle}
        lede={s.heroLede}
        before={s.isCore ? <span className="sh-core">★ Our core specialism</span> : undefined}
        actions={
          <Link className="btn" href={`/contact?route=${s.isCore ? 'exp' : 'idea'}#ct-form`}>
            {s.heroCta} <Arrow />
          </Link>
        }
        image={s.heroImage}
      />

      <section className="sec wrap" aria-label={s.create.eyebrow}>
        <JHead eyebrow={s.create.eyebrow} heading={s.create.heading} />
        <div className="cr4">
          {s.create.items.map((c, i) => (
            <div key={c.title} className="cr fade">
              <Pic img={c.image} sizes="(max-width: 720px) 50vw, 25vw" decorative />
              <span className="cr-n">{n2(i)}</span>
              <span className="cr-t">
                <b>{c.title}</b>
                {c.text && <small>{c.text}</small>}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label={s.outcomes.eyebrow}>
        <JHead eyebrow={s.outcomes.eyebrow} heading={s.outcomes.heading} />
        <div className="wy wy3">
          {s.outcomes.items.map((o, i) => (
            <div key={o.title} className="wy-c fade" style={{ ['--t' as string]: tint(TINTS[i % 3]) }}>
              <span className="oc-i">
                <Icon name={OUTCOME_ICONS[i % 3]} />
              </span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label={s.included.eyebrow}>
        <JHead eyebrow={s.included.eyebrow} heading={s.included.heading} side={s.included.note ? <span className="j-note">{s.included.note}</span> : undefined} />
        <ul className="inc">
          {s.included.items.map((it, i) => (
            <li key={it} className="fade">
              <span>{n2(i)}</span>
              {it}
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" aria-label={s.steps.eyebrow}>
        <JHead eyebrow={s.steps.eyebrow} heading={s.steps.heading} />
        <ol className="flow">
          {s.steps.items.map((st, i) => (
            <li key={st.title} className="fade">
              <span className="fl-n">Step {i + 1}</span>
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {workCards.length > 0 && (
        <section className="sec wrap" aria-label={s.work.eyebrow}>
          <JHead
            eyebrow={s.work.eyebrow}
            heading={s.work.heading}
            side={
              <Link className="j-link" href="/work">
                All work →
              </Link>
            }
          />
          <div className="wk">
            {workCards.map(({ p, sub }) => (
              <WorkCard key={p.slug} p={p} sub={sub} />
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label={s.audience.eyebrow}>
        <div className="fit fade">
          <div>
            <Pill>{s.audience.eyebrow}</Pill>
            <h2>{rich(s.audience.heading)}</h2>
          </div>
          <ul>
            {s.audience.items.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec wrap" aria-label="Related services">
          <JHead
            eyebrow="Pairs well with"
            heading="Related *services.*"
            side={
              <Link className="j-link" href="/what-we-do">
                All services →
              </Link>
            }
          />
          <div className="svg">
            {related.map((r) => (
              <ServiceCard key={r.slug} s={{ ...r, isCore: false }} />
            ))}
          </div>
        </section>
      )}

      <CtaCard settings={settings} />
      <JsonLd data={[serviceLd, breadcrumbLd([{ name: 'What we do', path: '/what-we-do' }, { name: s.title, path: `/what-we-do/${s.slug}` }])]} />
    </>
  )
}
