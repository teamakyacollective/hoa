'use client'

import { useState } from 'react'

/** Category filter pills. Shows or hides the cards (with data-cat) in the same section. */
export function Filter({ tabs }: { tabs: { value: string; label: string }[] }) {
  const [cur, setCur] = useState('all')
  const pick = (v: string, el: HTMLElement) => {
    setCur(v)
    const sec = el.closest('section')
    sec?.querySelectorAll<HTMLElement>('.wk9 .wk-c').forEach((c) => c.classList.toggle('hide', v !== 'all' && c.dataset.cat !== v))
  }
  return (
    <div className="flt" role="tablist">
      {tabs.map((t) => (
        <button key={t.value} type="button" role="tab" aria-selected={cur === t.value} onClick={(e) => pick(t.value, e.currentTarget)}>
          {t.label}
        </button>
      ))}
    </div>
  )
}
