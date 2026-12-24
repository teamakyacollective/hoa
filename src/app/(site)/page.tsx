import Link from 'next/link'
import { articleHref, articleMeta, catLabel, LogoTile, projectHref } from '@/components/cards'
import { HeroSlider } from '@/components/home/HeroSlider'
import { Voices } from '@/components/home/Voices'
import { Arrow, Icon } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { plain, rich } from '@/components/Rich'
import { CtaCard, n2, Pill, tint } from '@/components/ui'
import { getArticles, getLogos, getPage, getProjects, getServices, getSettings, getTestimonials } from '@/lib/content'
import { pageMeta } from '@/lib/seo'


export async function generateMetadata() {
  const [settings, page] = await Promise.all([getSettings(), getPage('home')])
  return pageMeta({ settings, title: page.seo.title || undefined, description: page.seo.description || undefined, path: '/' })
}

const W = ['w-a', 'w-b', 'w-c', 'w-d', 'w-e']

export default async function HomePage() {
  const [settings, p, services, logos, projects, testimonials, articles] = await Promise.all([
    getSettings(),
    getPage('home'),
    getServices(),
    getLogos(),
    getProjects(),
    getTestimonials(),
    getArticles(),
  ])
  const core = services.find((s) => s.isCore)
  const rest = services.filter((s) => !s.isCore)
  const work = projects.slice(0, 5)
  const posts = articles.slice(0, 4)
  let count = 0
  const total = p.cycle.stages.reduce((n, s) => n + s.items.length, 0)

  return (
    <>
      <HeroSlider {...p.hero} />

      <div className="marq" aria-label="Everything we do">
        <div className="marq-row">
          {[0, 1].map((k) => (
            <span key={k} aria-hidden={k === 1 ? true : undefined}>
              {p.marquee.items.map((m, i) => (
                <span key={i} style={{ display: 'contents' }}>
                  {i % 2 ? <em>{m.label}</em> : m.label}{' '}
                  <i>
                    <Pic img={m.image} sizes="80px" decorative />
                  </i>{' '}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {logos.length > 0 && (
        <section className="logos" aria-label="Clients">
          <div className="wrap logos-head">
            <p>{p.logos.heading}</p>
          </div>
          <div className="wrap">
            <div className="lgrid fade">
              {logos.map((l, i) => (
                <span key={i} className="lg-in" style={{ ['--i' as string]: i }}>
                  <LogoTile l={l} i={i} />
                </span>
              ))}
            </div>
          </div>
        </section>
      )}


      <section className="state wrap" aria-label={p.statement.eyebrow}>
        <Pill>{p.statement.eyebrow}</Pill>
        <h2 className="fade">
          {p.statement.lead}{' '}
          {p.statement.words.map((w, i) => {
            const pic = (
              <span className="inl">
                <Pic img={w.image} sizes="120px" decorative />
              </span>
            )
            // the last word and the closing word wrap as one, so the closing word never sits alone on a line
            return i === p.statement.words.length - 1 ? (
              <span key={i} className="sw-end">
                {pic} {w.text} <em>{p.statement.end}</em>
              </span>
            ) : (
              <span key={i}>
                <span className="sw">
                  {pic} {w.text}
                </span>{' '}
              </span>
            )
          })}
        </h2>
      </section>

      <section className="sec wrap" aria-label={p.ways.eyebrow}>
        <div className="sec-head">
          <Pill>{p.ways.eyebrow}</Pill>
          <h2>{rich(p.ways.heading)}</h2>
        </div>
        <div className="ways-grid">
          {p.ways.cards.map((c) => (
            <Link key={c.title} className="way fade" href={c.href}>
              <Pic img={c.image} sizes="(max-width: 720px) 100vw, 50vw" />
              <div className="top">
                <span className="tag">{c.tag}</span>
                <span className="arr" aria-hidden="true">
                  <Arrow w={16} h={12} sw={1.7} />
                </span>
              </div>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="for">
                  {c.chips.map((ch) => (
                    <span key={ch}>{ch}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec wrap" data-live="/what-we-do" aria-label="Consulting services">
        <div className="sec-head">
          <Pill>{p.services.eyebrow}</Pill>
          <h2>{rich(p.services.heading)}</h2>
          <p>{p.services.intro}</p>
        </div>
        <div className="bento">
          {core && (
            <Link className="b b-core fade" href={`/what-we-do/${core.slug}`}>
              <Pic img={p.services.coreImage} sizes="(max-width: 720px) 100vw, 50vw" />
              <span className="star">{p.services.coreLabel}</span>
              <span className="num">{core.number}</span>
              <h3>{rich(p.services.coreHeading)}</h3>
              <p>{p.services.coreText}</p>
            </Link>
          )}
          {rest.map((s, i) => (
            <BentoItem key={s.slug} s={s} i={i} p={p} />
          ))}
          <div className="b b-who fade">
            <h3>{rich(p.services.whoHeading)}</h3>
            <div className="ps">
              {p.services.who.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
          </div>
          <div className="b b-ph fade">
            <Pic img={p.services.photo2.image} sizes="(max-width: 720px) 100vw, 25vw" />
            <span className="chip">
              <b>{p.services.photo2.symbol}</b>
              {p.services.photo2.chip}
            </span>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-live="/what-we-do" aria-label={p.experiences.eyebrow}>
        <div className="xp-band">
          <div className="xp-txt">
            <Pill>{p.experiences.eyebrow}</Pill>
            <h2>{rich(p.experiences.heading)}</h2>
            <p>{p.experiences.text}</p>
            <ul className="xp-list">
              {p.experiences.list.map((x) => (
                <li key={x.title}>
                  <i>
                    <Pic img={x.image} sizes="64px" decorative />
                  </i>
                  <b>{x.title}</b>
                  <span>{x.text}</span>
                </li>
              ))}
            </ul>
            <Link className="btn" href="/experiences">
              {p.experiences.ctaLabel} <Arrow />
            </Link>
          </div>
          <div className="xp-vis fade">
            <div className="p1">
              <Pic img={p.experiences.image1} sizes="(max-width: 720px) 70vw, 30vw" />
            </div>
            <div className="p2">
              <Pic img={p.experiences.image2} sizes="(max-width: 720px) 60vw, 25vw" />
            </div>
            <span className="chip x1">
              <b>✦</b>
              {p.experiences.chip1}
            </span>
            <span className="chip x2">
              <b>⇄</b>
              {p.experiences.chip2}
            </span>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-live="/property-management" aria-label="Property operations and management">
        <div className="prop">
          <div className="prop-vis fade">
            <div className="ph">
              <Pic img={p.property.image} sizes="(max-width: 720px) 100vw, 50vw" />
            </div>
            <div className="mini">
              <Pic img={p.property.miniImage} sizes="200px" decorative />
            </div>
            <div className="status">
              <small>{p.property.statusTitle}</small>
              {p.property.status.map((s) => (
                <div key={s.label}>
                  <i>{s.symbol}</i>
                  {s.label}
                </div>
              ))}
            </div>
          </div>
          <div className="prop-txt">
            <Pill>{p.property.eyebrow}</Pill>
            <h2>{rich(p.property.heading)}</h2>
            <p>{p.property.text}</p>
            <div className="types">
              <span className="types-h">{p.property.typesHeading}</span>
              {p.property.types.map((t) => (
                <div key={t.label}>
                  <Icon name={t.icon} size={22} sw={1.6} />
                  {t.label}
                </div>
              ))}
            </div>
            <Link className="btn" href="/contact?route=prop#ct-form">
              {p.property.ctaLabel} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec wrap cyc" data-live="/property-management" aria-label="What we handle for property owners">
        <div className="cyc-head">
          <div>
            <Pill>{p.cycle.eyebrow}</Pill>
            <h2>{rich(p.cycle.heading)}</h2>
          </div>
          <p>{p.cycle.intro}</p>
        </div>
        <div className="phases">
          {p.cycle.stages.map((st, si) => (
            <article key={st.title} className="phase fade" style={{ ['--tint' as string]: tint(st.tint) }}>
              <div className="ph-img">
                <Pic img={st.image} sizes="(max-width: 720px) 100vw, 25vw" decorative />
              </div>
              <div className="ph-body">
                <div className="ph-top">
                  <span className="ph-n">Stage {si + 1}</span>
                  <span className="ph-c">
                    {st.items.length} of {total}
                  </span>
                </div>
                <h3>{st.title}</h3>
                <ul>
                  {st.items.map((it) => (
                    <li key={it}>
                      <span>{n2(count++)}</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {work.length > 0 && (
        <section className="sec wrap work" data-live="/work" aria-label="Our work">
          <div className="j-head">
            <div>
              <Pill>{p.work.eyebrow}</Pill>
              <h2>{rich(p.work.heading)}</h2>
            </div>
            <div className="j-side">
              <Link className="btn light" href="/work">
                {p.work.ctaLabel} <Arrow />
              </Link>
            </div>
          </div>
          <div className="w-grid">
            {work.map((w, i) => (
              <Link key={w.slug} className={`w-card ${W[i]} fade`} href={projectHref(w)}>
                <Pic img={w.cardImage} sizes="(max-width: 720px) 100vw, 40vw" decorative />
                <span className="w-cat">{w.tag}</span>
                <span className="w-cap">
                  <span>
                    <b className={w.placeholder ? 'slot' : undefined}>{w.cardTitle || plain(w.title)}</b>
                    <small>{[w.client, w.year].filter(Boolean).join(' · ')}</small>
                  </span>
                  <i aria-hidden="true">
                    <Arrow w={14} h={10} sw={1.7} />
                  </i>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label={p.how.eyebrow}>
        <div className="sec-head">
          <Pill>{p.how.eyebrow}</Pill>
          <h2>{rich(p.how.heading)}</h2>
        </div>
        <div className="rise">
          {p.how.steps.map((s, i) => (
            <div key={s.title} className="st fade" style={{ ['--k' as string]: i, ['--tint' as string]: tint(['peach', 'butter', 'sage', 'mist'][i % 4]) }}>
              <span className="n">{n2(i)}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.note && <small>{s.note}</small>}
            </div>
          ))}
        </div>
        <div className="scale">
          <span>{p.how.scaleStart}</span>
          <span>{p.how.scaleEnd}</span>
        </div>
      </section>

      <Voices eyebrow={p.voice.eyebrow} stamp={p.voice.stamp} items={testimonials.slice(0, 5)} />

      {posts.length > 0 && (
        <section className="sec wrap" data-live="/journal" aria-label="Journal">
          <div className="j-head">
            <div>
              <Pill>{p.journal.eyebrow}</Pill>
              <h2>{rich(p.journal.heading)}</h2>
            </div>
            <div className="j-side">
              <Link className="btn light" href="/journal">
                {p.journal.ctaLabel} <Arrow />
              </Link>
            </div>
          </div>
          <div className="journal">
            {posts.map((a, i) =>
              i === 0 ? (
                <Link key={a.slug} className="j-card big fade" href={articleHref(a)}>
                  <div className="j-img">
                    <Pic img={a.heroImage} sizes="(max-width: 720px) 100vw, 50vw" decorative />
                  </div>
                  <div className="j-meta">
                    <span className="j-tag">{catLabel(a.category)}</span>
                    <span>{articleMeta(a)}</span>
                  </div>
                  <h3>{plain(a.title)}</h3>
                  <span className="j-go" aria-hidden="true">
                    →
                  </span>
                </Link>
              ) : (
                <Link key={a.slug} className="j-card fade" href={articleHref(a)}>
                  <div className="j-img">
                    <Pic img={a.heroImage} sizes="160px" decorative />
                  </div>
                  <div>
                    <div className="j-meta">
                      <span className="j-tag">{catLabel(a.category)}</span>
                      <span>{articleMeta(a, false)}</span>
                    </div>
                    <h3>{plain(a.title)}</h3>
                  </div>
                </Link>
              ),
            )}
          </div>
        </section>
      )}

      <CtaCard settings={settings} />
    </>
  )
}

type HomeContent = Awaited<ReturnType<typeof getPage<'home'>>>

function BentoItem({ s, i, p }: { s: Awaited<ReturnType<typeof getServices>>[number]; i: number; p: HomeContent }) {
  const card = (
    <Link className="b b-svc fade" href={`/what-we-do/${s.slug}`} style={{ ['--tint' as string]: tint(s.tint) }}>
      <span className="ic">
        <Icon name={s.icon} size={22} sw={1.6} />
      </span>
      <span className="num">{s.number}</span>
      <h3>{s.title}</h3>
      <p>{s.homeBlurb}</p>
    </Link>
  )
  // the design places a photo tile after the fifth service
  if (i === 4)
    return (
      <>
        {card}
        <div className="b b-ph fade">
          <Pic img={p.services.photo1.image} sizes="(max-width: 720px) 100vw, 25vw" />
          <span className="chip">
            <b>{p.services.photo1.symbol}</b>
            {p.services.photo1.chip}
          </span>
        </div>
      </>
    )
  return card
}
