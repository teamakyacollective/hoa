import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Arrow, Icon } from '@/components/Icon'
import { JumpBar } from '@/components/JumpBar'
import { Pic } from '@/components/Pic'
import { plain, rich } from '@/components/Rich'
import { CtaCard, JHead, n2, tint } from '@/components/ui'
import { projectCategories } from '@/content/collections'
import { getPage, getProject, getProjects, getServices, getSettings } from '@/lib/content'
import { abs, breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getProjects()).filter((p) => !p.placeholder).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [settings, p] = await Promise.all([getSettings(), getProject(slug)])
  if (!p) return {}
  return pageMeta({
    settings,
    title: p.seo.title || plain(p.title),
    description: p.seo.description || p.excerpt,
    path: `/work/${p.slug}`,
    image: p.heroImage,
    type: 'article',
    publishedTime: p.publishedAt,
    section: p.tag,
    noindex: p.isSample,
  })
}

const T = ['peach', 'sage', 'butter', 'mist']

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const [settings, page, p, all, services] = await Promise.all([getSettings(), getPage('work'), getProject(slug), getProjects(), getServices()])
  if (!p) notFound()
  const L = page.caseStudy
  const cat = projectCategories.find((c) => c.value === p.category)?.label || p.tag
  const real = all.filter((x) => !x.placeholder)
  const idx = real.findIndex((x) => x.slug === p.slug)
  const next = real.length > 1 ? real[(idx + 1) % real.length] : all.find((x) => x.slug !== p.slug)
  const used = p.services.map((s) => services.find((x) => x.slug === s)).filter(Boolean) as typeof services

  const has = {
    overview: !!(p.overview.lede || p.overview.text || p.overview.facts.length),
    challenge: !!(p.challenge.points.length || p.challenge.goals.length),
    approach: p.approach.length > 0,
    process: p.phases.length > 0,
    services: used.length > 0,
    details: p.details.items.length > 0,
    execution: p.execution.stats.length > 0 || p.execution.gallery.length > 0,
    results: p.results.stats.length > 0 || p.results.beforeAfter.length > 0,
    learnings: p.learnings.length > 0,
    credits: p.credits.team.length > 0 || p.credits.partners.length > 0,
  }
  const jump = [
    has.overview && { id: 'overview', label: 'Overview' },
    has.challenge && { id: 'challenge', label: 'Challenge' },
    has.approach && { id: 'approach', label: 'Approach' },
    has.process && { id: 'process', label: 'Process' },
    has.details && { id: 'details', label: 'Experience' },
    has.results && { id: 'results', label: 'Results' },
    has.learnings && { id: 'learnings', label: 'Learnings' },
    has.credits && { id: 'credits', label: 'Credits' },
  ].filter(Boolean) as { id: string; label: string }[]
  const slot = (v: string) => (v.includes('[') ? 'slot' : undefined)

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: plain(p.title),
    description: p.seo.description || p.excerpt,
    image: [abs(p.heroImage.src)],
    datePublished: p.publishedAt || undefined,
    author: { '@type': 'Organization', name: settings.siteName, url: abs('/') },
    publisher: { '@id': `${abs('/')}#organization` },
    mainEntityOfPage: abs(`/work/${p.slug}`),
    about: used.map((s) => s.title),
  }

  return (
    <>
      <section className="a2-hero sh wrap" aria-label="Case study">
        <div className="cs-top">
          <nav className="ah-crumb" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/work">Work</Link></li>
              <li>{cat}</li>
            </ol>
          </nav>
          <h1>{rich(p.title)}</h1>
          <div className="cs-meta">
            {[
              ['Client', p.client],
              ['Location', p.location],
              ['Duration', p.duration],
              ['Engagement', p.engagement],
            ]
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <b className={slot(v)}>{v}</b>
                </div>
              ))}
          </div>
        </div>
        <div className="a2-pano fade">
          <Pic img={p.heroImage} sizes="100vw" priority />
        </div>
      </section>

      {jump.length > 2 && <JumpBar items={jump} />}

      {has.overview && (
        <section className="sec wrap cs-s" aria-label="Overview">
          <JHead id="overview" {...L.overview} />
          <div className="ov">
            <div className="ov-tx fade">
              {p.overview.lede && <p className="ov-lede">{p.overview.lede}</p>}
              {p.overview.text && <p>{p.overview.text}</p>}
            </div>
            {p.overview.facts.length > 0 && (
              <dl className="ov-k fade">
                {p.overview.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {has.challenge && (
        <section className="sec wrap cs-s" aria-label="Challenge and goals">
          <JHead id="challenge" {...L.challenge} />
          <div className="cg">
            <div className="cg-c dark fade">
              <small>Challenge</small>
              <h3>{rich(p.challenge.heading)}</h3>
              <ul>
                {p.challenge.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="cg-g">
              {p.challenge.goals.map((g, i) => (
                <div key={g.title} className="fade" style={{ ['--t' as string]: tint(T[i % 4]) }}>
                  <span>{n2(i)}</span>
                  <b>{g.title}</b>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {has.approach && (
        <section className="sec wrap cs-s" aria-label="Approach">
          <JHead id="approach" {...L.approach} />
          <div className="wy wy3">
            {p.approach.map((a, i) => (
              <div key={a.title} className="wy-c fade" style={{ ['--t' as string]: tint(T[i % 4]) }}>
                <span className="oc-i">
                  <Icon name={a.icon || 'star5'} />
                </span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {has.process && (
        <section className="sec wrap cs-s" aria-label="Process">
          <JHead id="process" {...L.process} />
          <ol className="prs">
            {p.phases.map((ph, i) => (
              <li key={ph.title} className="pr fade">
                <div className="pr-ph">
                  <Pic img={ph.image} sizes="(max-width: 720px) 100vw, 40vw" alt={ph.image.alt || `Phase ${n2(i)}: ${ph.title}`} />
                </div>
                <div className="pr-tx">
                  <span className="pr-k">
                    <b>Phase {n2(i)}</b>
                    <small>{ph.timing}</small>
                  </span>
                  <h3>{ph.title}</h3>
                  <ul>
                    {ph.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {has.services && (
        <section className="sec wrap cs-s" aria-label="Services involved">
          <JHead id="services" {...L.services} />
          <div className="sis">
            {used.map((s) => (
              <Link key={s.slug} className="si fade" href={`/what-we-do/${s.slug}`}>
                <Pic img={s.cardImage} sizes="80px" decorative />
                <span>
                  <small>Service {s.number}</small>
                  <b>{s.shortTitle || s.title}</b>
                </span>
                <em>→</em>
              </Link>
            ))}
          </div>
        </section>
      )}

      {has.details && (
        <section className="sec wrap cs-s" aria-label="Experience details">
          <JHead id="details" eyebrow={p.details.eyebrow} heading={p.details.heading} />
          <div className="dt">
            {p.details.items.map((d) => (
              <article key={d.title} className="dt-c fade">
                <Pic img={d.image} sizes="(max-width: 720px) 100vw, 33vw" />
                <div>
                  <small>{d.label}</small>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {has.execution && (
        <section className="sec wrap cs-s" aria-label="Execution">
          <JHead id="execution" {...L.execution} />
          {p.execution.stats.length > 0 && (
            <div className="ex-s">
              {p.execution.stats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {p.execution.gallery.length > 0 && (
            <div className="gl">
              {p.execution.gallery.map((g, i) => (
                <figure key={i} className="gl-c fade">
                  <Pic img={g} sizes="(max-width: 720px) 50vw, 33vw" />
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {has.results && (
        <section className="sec wrap cs-s" aria-label="Results">
          <JHead id="results" {...L.results} />
          {p.results.stats.length > 0 && (
            <div className="rsg">
              {p.results.stats.map((s, i) => (
                <div key={s.label} className="fade" style={{ ['--t' as string]: tint(T[i % 4]) }}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {p.results.beforeAfter.length > 0 && (
            <div className="ba fade">
              <div className="ba-h">
                <span></span>
                <b>Before</b>
                <b className="a">After</b>
              </div>
              {p.results.beforeAfter.map((r) => (
                <div key={r.label} className="ba-r">
                  <span>{r.label}</span>
                  <b className="b">{r.before}</b>
                  <b className="a">{r.after}</b>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {p.quote?.text && (
        <section className="sec wrap" aria-label="Client words">
          <figure className="bq fade">
            <div className="bq-ph">
              <Pic img={p.quote.image} sizes="(max-width: 720px) 100vw, 40vw" />
            </div>
            <div className="bq-tx">
              <span className="bq-m">“</span>
              <blockquote>{p.quote.text}</blockquote>
              <figcaption>
                <b className={slot(p.quote.name)}>{p.quote.name}</b>
                <small className={slot(p.quote.role)}>{p.quote.role}</small>
              </figcaption>
            </div>
          </figure>
        </section>
      )}

      {has.learnings && (
        <section className="sec wrap cs-s" aria-label="Learnings">
          <JHead id="learnings" {...L.learnings} />
          <div className="ln">
            {p.learnings.map((l, i) => (
              <div key={l.title} className="fade">
                <span>{n2(i)}</span>
                <b>{l.title}</b>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {has.credits && (
        <section className="sec wrap cs-s" aria-label="Credits">
          <JHead id="credits" {...L.credits} />
          <div className="cr2">
            {(
              [
                [settings.siteName, p.credits.team],
                ['Partners', p.credits.partners],
              ] as const
            )
              .filter(([, list]) => list.length)
              .map(([title, list]) => (
                <div key={title} className="cr2-c fade">
                  <small>{title}</small>
                  <ul>
                    {list.map((c, i) => (
                      <li key={i}>
                        <span>{c.role}</span>
                        <b className={slot(c.name)}>{c.name}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label="Next project">
        {next && next.slug !== p.slug && (
          <Link className="nxp fade" href={next.placeholder ? '/work' : `/work/${next.slug}`}>
            <Pic img={next.cardImage} sizes="100vw" decorative />
            <span className="nxp-t">
              <small>{L.nextLabel}</small>
              <b className={next.placeholder ? 'slot' : undefined}>{next.cardTitle || plain(next.title)}</b>
              <span className="nxp-go">
                <Arrow w={16} h={12} sw={1.7} />
              </span>
            </span>
          </Link>
        )}
        <div className="nxp-back">
          <Link className="btn light" href="/work">
            {L.backLabel}
          </Link>
        </div>
      </section>

      <CtaCard settings={settings} />
      <JsonLd data={[articleLd, breadcrumbLd([{ name: 'Work', path: '/work' }, { name: p.cardTitle || plain(p.title) }])]} />
    </>
  )
}
