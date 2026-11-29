import { Fragment, type ReactNode } from 'react'

/**
 * Renders headline markup from Sanity or defaults:
 *   *words* -> <em> (italic serif accent)   ~words~ -> <span class="f"> (faded)   new line -> <br>
 */
export function rich(text: string | undefined | null, emClass?: string): ReactNode {
  if (!text) return null
  return text.split('\n').map((line, li, lines) => {
    const parts: ReactNode[] = []
    const re = /\*([^*]+)\*|~([^~]+)~/g
    let last = 0
    let m: RegExpExecArray | null
    let i = 0
    while ((m = re.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index))
      if (m[1] !== undefined) parts.push(<em key={i++} className={emClass}>{m[1]}</em>)
      else parts.push(<span key={i++} className="f">{m[2]}</span>)
      last = m.index + m[0].length
    }
    if (last < line.length) parts.push(line.slice(last))
    return (
      <Fragment key={li}>
        {parts}
        {li < lines.length - 1 && <br />}
      </Fragment>
    )
  })
}

/** Plain text version of headline markup, for metadata and alt text. */
export const plain = (text: string | undefined | null) => (text || '').replace(/[*~]/g, '').replace(/\s*\n\s*/g, ' ').trim()

export function Rich({ text, emClass }: { text?: string | null; emClass?: string }) {
  return <>{rich(text, emClass)}</>
}
