import { sanityDataset, sanityProjectId } from './env'

export type Img = { src: string; alt: string; width: number; height: number }

/** The placeholder photos from the locked designs, in /public/img. */
const LOCAL: Record<string, [number, number]> = {
  'farm-walk': [1200, 1490],
  'garden-dance': [736, 981],
  grove: [1200, 1490],
  illustrated: [736, 913],
  lawn: [736, 919],
  'party-games': [736, 915],
  path: [1200, 1490],
  reading: [736, 981],
  'sunset-picnic': [736, 982],
  workshop: [1200, 1490],
}
export type LocalPhoto = keyof typeof LOCAL

export function photo(name: string, alt = ''): Img {
  const [width, height] = LOCAL[name] || [1200, 1500]
  return { src: `/img/${name}.jpg`, alt, width, height }
}

type SanityImage = { _type?: string; asset?: { _ref?: string; _id?: string; url?: string }; alt?: string }

export function isSanityImage(v: unknown): v is SanityImage {
  return !!v && typeof v === 'object' && 'asset' in (v as object) && !!(v as SanityImage).asset
}

/** Turns a Sanity image field into {src, alt, width, height} without an extra query. */
export function fromSanityImage(v: SanityImage): Img | null {
  const ref = v.asset?._ref || v.asset?._id || ''
  const m = ref.match(/^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/)
  if (!m || !sanityProjectId) return null
  const [, id, w, h, fmt] = m
  return {
    src: `https://cdn.sanity.io/images/${sanityProjectId}/${sanityDataset}/${id}-${w}x${h}.${fmt}`,
    alt: v.alt || '',
    width: Number(w),
    height: Number(h),
  }
}
