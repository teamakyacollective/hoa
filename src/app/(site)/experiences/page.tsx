import Link from 'next/link'
import { fmtDate } from '@/components/cards'
import { Arrow } from '@/components/Icon'
import { Pic } from '@/components/Pic'
import { rich } from '@/components/Rich'
import { CtaCard, JHead, n2, PageHero, Pill } from '@/components/ui'
import { placeholderGallery } from '@/content/collections'
import { getEvents, getPage, getSettings } from '@/lib/content'
import { showPlaceholders } from '@/lib/env'
import { abs, breadcrumbLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const [settings, p] = await Promise.all([getSettings(), getPage('experiences')])
  return pageMeta({ settings, title: p.seo.title, description: p.seo.description, path: '/experiences', image: p.hero.image })
}

export default async function ExperiencesPage() {
  const [settings, p, events] = await Promise.all([getSettings(), getPage('experiences'), getEvents()])
  const gallery = p.moments.gallery.length ? p.moments.gallery : showPlaceholders ? placeholderGallery : []

  const eventsLd = events
    .filter((e) => !e.placeholder && e.date)
    .map((e) => ({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: e.title,
      startDate: e.date,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: e.venue, address: e.city },
      image: [abs(e.image.src)],
      organizer: { '@id': `${abs('/')}#organization` },
      url: e.url || abs('/experiences'),
    }))

  return (
    <>
      <PageHero
        label="Experiences"
        sh
        crumb={p.hero.crumb}
        title={p.hero.title}
        lede={p.hero.lede}
        actions={
          <Link className="btn" href="/contact?route=exp#ct-form">
            {p.hero.ctaLabel} <Arrow />
          </Link>
        }
        image={p.hero.image}
      />

      <section className="sec wrap" aria-label="Experience formats">
        <JHead eyebrow={p.formats.eyebrow} heading={p.formats.heading} />
        <div className="xfs">
          {p.formats.items.map((f, i) => (
            <article key={f.title} className="xf fade">
              <div className="xf-ph">
                <Pic img={f.image} sizes="(max-width: 720px) 100vw, 33vw" decorative />
                <span className="cr-n">{n2(i)}</span>
              </div>
              <div className="xf-tx">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <div className="xf-ch">
                  {f.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label={p.audiences.eyebrow}>
        <JHead eyebrow={p.audiences.eyebrow} heading={p.audiences.heading} />
        <div className="au2">
          {p.audiences.items.map((a) => (
            <Link key={a.label} className="au2-c fade" href={a.href}>
              <Pic img={a.image} sizes="(max-width: 720px) 100vw, 50vw" decorative />
              <span className="au2-t">
                <small>{a.label}</small>
                <b>{a.title}</b>
                <span className="au2-l">
                  {a.points.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
                <span className="au2-go">{a.linkLabel} →</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {events.length > 0 && (
        <section className="sec wrap" aria-label="Upcoming experiences">
          <JHead eyebrow={p.upcoming.eyebrow} heading={p.upcoming.heading} />
          <ul className="evs">
            {events.map((e, i) => {
              const d = e.date ? new Date(e.date + 'T00:00:00') : null
              const slot = e.placeholder ? 'slot' : undefined
              return (
                <li key={i} className="ev fade">
                  <span className="ev-d">
                    <b className={slot}>{d ? d.getDate() : '[00]'}</b>
                    <small className={slot}>{d ? d.toLocaleDateString('en-IN', { month: 'short' }) : '[Mon]'}</small>
                  </span>
                  <Pic img={e.image} sizes="120px" decorative />
                  <span className="ev-t">
                    <span className="ev-tag">{e.type}</span>
                    <b className={slot}>{e.title}</b>
                    <small className={slot}>
                      {[e.venue, e.city].filter(Boolean).join(' · ')}
                      {d && <span className="sr"> on {fmtDate(e.date)}</span>}
                    </small>
                  </span>
                  <Link className="btn light" href={e.url || '/contact?route=exp#ct-form'}>
                    {p.upcoming.enquireLabel}
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="sec wrap" aria-label="Moments">
          <JHead
            eyebrow={p.moments.eyebrow}
            heading={p.moments.heading}
            side={
              <Link className="j-link" href="/work">
                {p.moments.linkLabel} →
              </Link>
            }
          />
          <div className="gl gl4">
            {gallery.map((g, i) => (
              <figure key={i} className="gl-c fade">
                <Pic img={g} sizes="(max-width: 720px) 50vw, 25vw" />
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="sec wrap" aria-label={p.partners.eyebrow}>
        <div className="fit fade">
          <div>
            <Pill>{p.partners.eyebrow}</Pill>
            <h2>{rich(p.partners.heading)}</h2>
            <p className="fit-p">{p.partners.text}</p>
            <Link className="btn" href="/contact?route=exp#ct-form">
              {p.partners.ctaLabel} <Arrow />
            </Link>
          </div>
          <ul>
            {p.partners.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaCard settings={settings} />
      <JsonLd data={[breadcrumbLd([{ name: 'Experiences', path: '/experiences' }]), ...eventsLd]} />
    </>
  )
}
