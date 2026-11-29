'use client'

type LoaderArgs = { src: string; width: number; quality?: number }

/** Sanity images are resized by Sanity's CDN. Local placeholder photos are served as they are. */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith('https://cdn.sanity.io/')) {
    const url = new URL(src)
    url.searchParams.set('w', String(width))
    url.searchParams.set('q', String(quality || 78))
    url.searchParams.set('auto', 'format')
    url.searchParams.set('fit', 'max')
    return url.toString()
  }
  return `${src}?w=${width}`
}
