import { ICONS } from './icons'

type Props = { name: string; size?: number; sw?: number; className?: string }

/** Content icons (service, property, contact icons). Names are listed in icons.ts. */
export function Icon({ name, size = 24, sw = 1.5, className }: Props) {
  const inner = ICONS[name]
  if (!inner) return null
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

/** The long arrow used on buttons. */
export const Arrow = ({ w = 14, h = 10, sw = 1.6 }: { w?: number; h?: number; sw?: number }) => (
  <svg width={w} height={h} viewBox="0 0 16 10" aria-hidden="true">
    <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth={sw} />
  </svg>
)

/** The short arrow used on light buttons. */
export const ArrowShort = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)
