'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Img } from '@/lib/img'
import { Icon } from './Icon'

export type PickerTab = {
  tab: string
  icon: string
  title: string
  text: string
  image: Img
  services: { href: string; label: string; title: string; image: Img }[]
}

const Ph = ({ img, sizes }: { img: Img; sizes: string }) => <Image src={img.src} width={img.width} height={img.height} alt="" sizes={sizes} />

/** "Where are you starting from?" tabs on What we do. */
export function Picker({ tabs, beginLabel, moreLabel }: { tabs: PickerTab[]; beginLabel: string; moreLabel: string }) {
  const [cur, setCur] = useState(0)
  return (
    <div className="pk">
      <div className="pk-tabs" role="tablist">
        {tabs.map((t, i) => (
          <button key={t.tab} type="button" role="tab" id={`pk-t${i}`} aria-controls={`pk-p${i}`} className="pk-t" aria-selected={i === cur} onClick={() => setCur(i)}>
            <span className="pk-ic">
              <Icon name={t.icon} />
            </span>
            <span>{t.tab}</span>
          </button>
        ))}
      </div>
      <div className="pk-panels">
        {tabs.map((t, i) => (
          <div key={t.tab} id={`pk-p${i}`} aria-labelledby={`pk-t${i}`} className={`pk-p${i === cur ? ' on' : ''}`} role="tabpanel" hidden={i !== cur ? undefined : undefined}>
            <div className="pk-ph">
              <Ph img={t.image} sizes="(max-width: 720px) 100vw, 50vw" />
              <div className="pk-cap">
                <span className="pk-ic light">
                  <Icon name={t.icon} />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </div>
            <div className="pk-list">
              <small className="pk-eb">{beginLabel}</small>
              {t.services.map((s) => (
                <Link key={s.href} className="pk-s" href={s.href}>
                  <span className="pk-th">
                    <Ph img={s.image} sizes="64px" />
                  </span>
                  <span className="pk-sn">
                    <small>{s.label}</small>
                    <b>{s.title}</b>
                  </span>
                  <span className="pk-go">→</span>
                </Link>
              ))}
              <Link className="pk-more" href="/contact#ct-form">
                {moreLabel} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
