import { showPlaceholders } from '@/lib/env'
import type { Settings } from '@/lib/content'

export type ContactItem = { kind: 'email' | 'phone' | 'whatsapp' | 'instagram' | 'linkedin' | 'city'; label: string; value: string; href?: string; placeholder?: boolean }

const PH: Record<ContactItem['kind'], string> = {
  email: '[email]',
  phone: '[phone]',
  whatsapp: '[WhatsApp]',
  instagram: '[@handle]',
  linkedin: '[LinkedIn]',
  city: '[city, region]',
}

/** Contact details from Site settings, with "[email]" style placeholders while placeholders are on. */
export function contactItems(s: Settings, kinds: ContactItem['kind'][]): ContactItem[] {
  const out: ContactItem[] = []
  for (const kind of kinds) {
    let value = ''
    let href: string | undefined
    let label = ''
    if (kind === 'email') {
      label = 'Email'
      value = s.email
      href = s.email ? `mailto:${s.email}` : undefined
    } else if (kind === 'phone') {
      label = 'Phone & WhatsApp'
      value = s.phone
      href = s.phone ? `tel:${s.phone.replace(/[^+\d]/g, '')}` : undefined
    } else if (kind === 'whatsapp') {
      label = 'WhatsApp'
      value = s.whatsapp ? 'WhatsApp' : ''
      href = s.whatsapp ? `https://wa.me/${s.whatsapp.replace(/\D/g, '')}` : undefined
    } else if (kind === 'instagram') {
      label = 'Instagram'
      value = s.instagramHandle || (s.instagramUrl ? 'Instagram' : '')
      href = s.instagramUrl || undefined
    } else if (kind === 'linkedin') {
      label = 'LinkedIn'
      value = s.linkedinUrl ? 'LinkedIn' : ''
      href = s.linkedinUrl || undefined
    } else if (kind === 'city') {
      label = 'Based in'
      value = [s.city, s.region].filter(Boolean).join(', ')
    }
    if (value) out.push({ kind, label, value, href })
    else if (showPlaceholders) out.push({ kind, label, value: PH[kind], placeholder: true })
  }
  return out
}
