import type { getPage, getSettings } from '@/lib/content'
import { showPlaceholders } from '@/lib/env'
import { NewsletterForm } from './forms'
import { rich } from './Rich'
import { Pill } from './ui'

export function Newsletter({ settings, p }: { settings: Awaited<ReturnType<typeof getSettings>>; p: Awaited<ReturnType<typeof getPage<'journal'>>> }) {
  const freq = settings.newsletterFrequency || (showPlaceholders ? "[How often you'll send it]" : '')
  return (
    <section className="sec wrap" aria-label="Newsletter">
      <div className="nl fade">
        <div>
          <Pill>{p.newsletter.eyebrow}</Pill>
          <h2>{rich(p.newsletter.heading)}</h2>
          {freq && <p className={settings.newsletterFrequency ? undefined : 'slot'}>{freq}</p>}
        </div>
        <NewsletterForm placeholder={p.newsletter.placeholder} buttonLabel={p.newsletter.buttonLabel} source="journal" />
      </div>
    </section>
  )
}

