import type { Settings } from './content'

/** Pages that can be switched off in Site settings > Hide pages, and the web address each one owns. */
export const LIVE_PATHS = {
  about: '/about',
  whatWeDo: '/what-we-do',
  property: '/property-management',
  experiences: '/experiences',
  work: '/work',
  journal: '/journal',
  contact: '/contact',
} as const

export type LiveKey = keyof typeof LIVE_PATHS

export const isLive = (s: Settings, key: LiveKey) => s.hidePages?.[key] !== true

export const hiddenPaths = (s: Settings) => (Object.keys(LIVE_PATHS) as LiveKey[]).filter((k) => !isLive(s, k)).map((k) => LIVE_PATHS[k])

/**
 * CSS that removes every link to a switched-off page (menus, footer, buttons, cards), plus anything tagged
 * data-live="/path" (whole sections that only make sense when that page is live).
 */
export function hiddenCss(s: Settings, extra: string[] = []) {
  const paths = [...hiddenPaths(s), ...extra]
  if (!paths.length) return ''
  const links = (p: string) => [`a[href="${p}"]`, `a[href^="${p}/"]`, `a[href^="${p}?"]`, `a[href^="${p}#"]`]
  const sel = paths.flatMap((p) => [...links(p), ...links(p).map((l) => `li:has(> ${l})`), `[data-live="${p}"]`])
  return `${sel.join(',')}{display:none!important}`
}
