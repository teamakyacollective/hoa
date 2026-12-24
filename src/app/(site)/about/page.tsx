import Link from 'next/link'
import { LogoTile } from '@/components/cards'
import { Pic } from '@/components/Pic'
import { rich } from '@/components/Rich'
import { CtaCard, JHead, n2, PageHero, Pill, tint } from '@/components/ui'
import { getLogos, getPage, getSettings, getTeam, getTestimonials } from '@/lib/content'
import { breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('about')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/about', image: p.hero.image })
}

/** Splits long body copy into readable paragraphs: on line breaks, or at the sentence nearest the middle. */
function paras(text: string) {
  const byLine = text.split(/\n+/).map((t) => t.trim()).filter(Boolean)
  if (byLine.length > 1 || text.length < 320) return byLine
  const ends = [...text.matchAll(/[.!?]\s+(?=[A-Z])/g)].map((m) => (m.index ?? 0) + m[0].length)
  if (!ends.length) return [text]
  const cut = ends.reduce((a, b) => (Math.abs(b - text.length / 2) < Math.abs(a - text.length / 2) ? b : a))
  return [text.slice(0, cut).trim(), text.slice(cut).trim()]
}

export default async function AboutPage() {
  const [settings, p, team, logos, quotes] = await Promise.all([getSettings(), getPage('about'), getTeam(), getLogos(), getTestimonials()])
  // figures show only once real numbers are in; bracketed placeholders like [12+] stay hidden
  const stats = p.stats.filter((s) => s.value && !/^\[.*\]$/.test(s.value.trim()))
  const two = quotes.slice(0, 2)

  return (
    <>
      <PageHero label="About House of Aikyaa" crumb={p.hero.crumb} title={p.hero.title} lede={p.hero.lede} image={p.hero.image} />

      {stats.length > 0 && (
        <section className="sec wrap" aria-label="At a glance">
          <div className="g4 fade">
            {stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label={p.who.eyebrow}>
        <div className="split">
          <div className="split-ph fade">
            <Pic img={p.who.image} />
          </div>
          <div className="split-tx">
            <Pill>{p.who.eyebrow}</Pill>
            <h2>{rich(p.who.heading)}</h2>
            <ul className="ticks2">
              {p.who.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-label={p.story.eyebrow}>
        <div className="st">
          <div className="st-tx">
            <Pill>{p.story.eyebrow}</Pill>
            <h2>{rich(p.story.heading)}</h2>
            <p className="st-lede">{p.story.lede}</p>
            {paras(p.story.text).map((t) => (
              <p key={t} className="st-p">
                {t}
              </p>
            ))}
          </div>
          <div className="st-ph fade">
            <Pic img={p.story.image} />
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-label={p.why.eyebrow}>
        <JHead eyebrow={p.why.eyebrow} heading={p.why.heading} />
        <div className="wy">
          {p.why.items.map((w, i) => (
            <div key={w.title} className="wy-c fade" style={{ ['--t' as string]: tint(w.tint) }}>
              <span className="wy-n">{n2(i)}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {team.length > 0 && (
        <section className="sec wrap" aria-label={p.team.eyebrow}>
          <JHead eyebrow={p.team.eyebrow} heading={p.team.heading} />
          <div className="team4">
            {team.map((m, i) => (
              <figure key={i} className="fade">
                <div className="t4-ph">{m.photo ? <Pic img={m.photo} sizes="(max-width: 720px) 50vw, 25vw" alt={m.name} /> : <span>Photo</span>}</div>
                <figcaption>
                  <b className={m.placeholder ? 'slot' : undefined}>{m.name}</b>
                  <small className={m.placeholder && m.role.startsWith('[') ? 'slot' : undefined}>{m.role}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label={p.expertise.eyebrow}>
        <JHead eyebrow={p.expertise.eyebrow} heading={p.expertise.heading} />
        <div className="xg">
          {p.expertise.items.map((x) => (
            <Link key={x.title} className="xg-c fade" href={x.href}>
              <Pic img={x.image} sizes="(max-width: 720px) 50vw, 20vw" decorative />
              <span className="xg-t">
                <b>{x.title}</b>
                <small>{x.text}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label={p.method.eyebrow}>
        <JHead eyebrow={p.method.eyebrow} heading={p.method.heading} />
        <ol className="m4">
          {p.method.steps.map((m, i) => (
            <li key={m.title} className="fade">
              <div className="m4-ph">
                <Pic img={m.image} sizes="(max-width: 720px) 50vw, 25vw" decorative />
                <span>{n2(i)}</span>
              </div>
              <h3>{m.title}</h3>
            </li>
          ))}
        </ol>
      </section>

      {logos.length > 0 && (
        <section className="sec wrap" aria-label={p.clients.eyebrow}>
          <JHead eyebrow={p.clients.eyebrow} heading={p.clients.heading} />
          <div className="cl-grid">
            {logos.slice(0, 8).map((l, i) => (
              <LogoTile key={i} l={l} i={i + 9} />
            ))}
          </div>
        </section>
      )}

      {two.length > 0 && (
        <section className="sec wrap" aria-label={p.testimonials.eyebrow}>
          <JHead eyebrow={p.testimonials.eyebrow} heading={p.testimonials.heading} />
          <div className="tq2">
            {two.map((t, i) => (
              <figure key={i} className="fade">
                <div className="tq-ph">
                  <Pic img={t.image} sizes="(max-width: 720px) 100vw, 25vw" decorative />
                </div>
                <div className="tq-tx">
                  <blockquote className={t.placeholder ? 'slot' : undefined}>
                    “{t.placeholder ? (i === 0 ? '[A short quote from a hospitality client.]' : '[A short quote from a property owner.]') : rich(t.quote)}”
                  </blockquote>
                  <figcaption>
                    <b className={t.placeholder ? 'slot' : undefined}>{t.name}</b>
                    <small className={t.placeholder ? 'slot' : undefined}>{[t.role, t.business].filter(Boolean).join(', ')}</small>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>
      )}

      <CtaCard settings={settings} />
      <JsonLd data={breadcrumbLd([{ name: 'About', path: '/about' }])} />
    </>
  )
}
