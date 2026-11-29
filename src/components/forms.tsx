'use client'

import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icon'

type Status = { state: 'idle' | 'sending' | 'ok' | 'err'; msg?: string }

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again, or write to us directly.')
  return data
}

export function NewsletterForm({ placeholder, buttonLabel, source }: { placeholder: string; buttonLabel: string; source: string }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const id = `nl-e-${source.replace(/\W/g, '')}`
  return (
    <form
      className="nl-f"
      onSubmit={async (e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        setStatus({ state: 'sending' })
        try {
          await post('/api/newsletter', { email: f.get('email'), company: f.get('company'), source })
          setStatus({ state: 'ok', msg: "You're on the list. Thank you." })
          e.currentTarget?.reset?.()
        } catch (err) {
          setStatus({ state: 'err', msg: (err as Error).message })
        }
      }}
    >
      <label className="sr" htmlFor={id}>
        Email address
      </label>
      <input id={id} name="email" type="email" required autoComplete="email" placeholder={placeholder} />
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? 'Sending…' : buttonLabel}
      </button>
      {status.msg && (
        <p className={`form-msg ${status.state === 'ok' ? 'ok' : 'err'}`} role="status" style={{ flexBasis: '100%' }}>
          {status.msg}
        </p>
      )}
    </form>
  )
}

/** Reveals cards hidden beyond the first page (Journal). */
export function LoadMore({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)
  if (done) return null
  return (
    <div className="jr-more" ref={ref}>
      <button
        type="button"
        className="btn light"
        onClick={() => {
          ref.current?.closest('section')?.querySelectorAll<HTMLElement>('[data-more]').forEach((el) => (el.hidden = false))
          setDone(true)
        }}
      >
        {label}
      </button>
    </div>
  )
}

type Route = { key: string; title: string; text: string; icon: string; tint: string }
type Topic = { value: string; label: string }

/** Route cards that pre-fill the contact form's topic. */
export function useRoute() {
  const [route, setRoute] = useState('')
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('route')
    if (r) setRoute(r)
  }, [])
  return [route, setRoute] as const
}

export function ContactBlock({
  routes,
  topics,
  icons,
  form,
  aside,
}: {
  routes: Route[]
  topics: Topic[]
  icons: Record<string, React.ReactNode>
  form: { eyebrow: React.ReactNode; heading: React.ReactNode; buttonLabel: string; successMessage: string; note: React.ReactNode }
  aside: React.ReactNode
}) {
  const [route, setRoute] = useRoute()
  const [flash, setFlash] = useState(0)
  const [pref, setPref] = useState('Email')
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)

  const pick = (k: string) => {
    setRoute(k)
    setFlash((f) => f + 1)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    formRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="sec wrap ct-sec" aria-label="Where are you starting">
        <div className="rts">
          {routes.map((r) => (
            <button
              key={r.key}
              type="button"
              className={`rt fade${route === r.key ? ' on' : ''}`}
              style={{ ['--t' as string]: `var(--${r.tint})` }}
              aria-pressed={route === r.key}
              onClick={() => pick(r.key)}
            >
              <span className="rt-i">{icons[r.icon]}</span>
              <b>{r.title}</b>
              <small>{r.text}</small>
              <span className="rt-go">→</span>
            </button>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-label="Send us a message" id="ct-form">
        <div className="ct">
          <form
            ref={formRef}
            className="ctf fade"
            noValidate={false}
            onSubmit={async (e) => {
              e.preventDefault()
              const f = new FormData(e.currentTarget)
              setStatus({ state: 'sending' })
              try {
                await post('/api/contact', {
                  name: f.get('name'),
                  email: f.get('email'),
                  phone: f.get('phone'),
                  city: f.get('city'),
                  topic: f.get('topic'),
                  business: f.get('business'),
                  message: f.get('message'),
                  preferred: pref,
                  company: f.get('company'),
                  page: window.location.pathname + window.location.search,
                })
                setStatus({ state: 'ok', msg: form.successMessage })
                formRef.current?.reset()
                setRoute('')
              } catch (err) {
                setStatus({ state: 'err', msg: (err as Error).message })
              }
            }}
          >
            <div className="ctf-h">
              <span className="pill">
                <i></i>
                {form.eyebrow}
              </span>
              <h2>{form.heading}</h2>
            </div>
            <div className="ctf-g">
              <label>
                <span>Your name</span>
                <input name="name" type="text" required autoComplete="name" placeholder="Full name" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
              </label>
              <label>
                <span>Phone or WhatsApp</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" />
              </label>
              <label>
                <span>City</span>
                <input name="city" type="text" autoComplete="address-level2" placeholder="Where are you based?" />
              </label>
              <label className="full">
                <span>What can we help with?</span>
                <select key={flash} name="topic" className={flash ? 'hl' : undefined} value={route} onChange={(e) => setRoute(e.target.value)}>
                  <option value="">Choose one</option>
                  {topics.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="full">
                <span>
                  Business or property name <em>(optional)</em>
                </span>
                <input name="business" type="text" autoComplete="organization" />
              </label>
              <label className="full">
                <span>Your message</span>
                <textarea name="message" rows={5} required placeholder="A few lines about what you have in mind" />
              </label>
              <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            </div>
            <div className="ctf-pref">
              <span id="pref-l">Best way to reach you</span>
              <div role="group" aria-labelledby="pref-l">
                {['Email', 'Phone', 'WhatsApp'].map((p) => (
                  <button key={p} type="button" aria-pressed={pref === p} onClick={() => setPref(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn ctf-send" type="submit" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : form.buttonLabel} <Arrow />
            </button>
            {status.msg ? (
              <p className={`form-msg ${status.state === 'ok' ? 'ok' : 'err'}`} role="status">
                {status.msg}
              </p>
            ) : (
              <p className="ctf-note">{form.note}</p>
            )}
          </form>
          {aside}
        </div>
      </section>
    </>
  )
}
