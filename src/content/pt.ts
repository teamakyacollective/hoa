/** Tiny helpers to write Portable Text (Sanity's rich text) in code, used for the sample article and the seed. */
import type { Img } from '@/lib/img'

let n = 0
const key = () => `k${(++n).toString(36)}`

type Span = { _type: 'span'; _key: string; text: string; marks: string[] }
type MarkDef = { _type: 'link'; _key: string; href: string }

/** Parses **bold** and [label](href) inside a string. */
function spans(text: string): { children: Span[]; markDefs: MarkDef[] } {
  const children: Span[] = []
  const markDefs: MarkDef[] = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) children.push({ _type: 'span', _key: key(), text: text.slice(last, m.index), marks: [] })
    if (m[1]) children.push({ _type: 'span', _key: key(), text: m[1], marks: ['strong'] })
    else {
      const k = key()
      markDefs.push({ _type: 'link', _key: k, href: m[3] })
      children.push({ _type: 'span', _key: key(), text: m[2], marks: [k] })
    }
    last = m.index + m[0].length
  }
  if (last < text.length) children.push({ _type: 'span', _key: key(), text: text.slice(last), marks: [] })
  return { children, markDefs }
}

export function block(text: string, style = 'normal', extra: Record<string, unknown> = {}) {
  return { _type: 'block' as const, _key: key(), style, ...spans(text), ...extra }
}
export const para = (t: string) => block(t)
export const h2 = (t: string) => block(t, 'h2')
export const h3 = (t: string) => block(t, 'h3')
export const quote = (t: string) => block(t, 'blockquote')
export const bullets = (items: string[]) => items.map((t) => block(t, 'normal', { listItem: 'bullet', level: 1 }))
export const numbered = (items: string[]) => items.map((t) => block(t, 'normal', { listItem: 'number', level: 1 }))
export const figure = (image: Img, caption = '') => ({ _type: 'figure' as const, _key: key(), image, caption })
export const pair = (a: Img, b: Img) => ({ _type: 'imagePair' as const, _key: key(), images: [a, b] })
export const checklist = (title: string, items: string[]) => ({ _type: 'checklist' as const, _key: key(), title, items })
