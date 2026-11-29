import Image from 'next/image'
import type { Img } from '@/lib/img'

type Props = {
  img: Img | null | undefined
  sizes?: string
  priority?: boolean
  alt?: string
  className?: string
  /** Decorative images get an empty alt. */
  decorative?: boolean
}

/** Responsive photo. Renders a single <img> so the design's CSS (object-fit, positioning) applies directly. */
export function Pic({ img, sizes = '(max-width: 720px) 100vw, 50vw', priority, alt, className, decorative }: Props) {
  if (!img?.src) return null
  return (
    <Image
      src={img.src}
      width={img.width}
      height={img.height}
      alt={decorative ? '' : (alt ?? img.alt ?? '')}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}
