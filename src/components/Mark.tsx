import type { Settings } from '@/lib/content'

/**
 * The logo. Drawn as a mask so it takes the text colour (ink on light, white over the hero photo).
 * "mark" is the hoa letters for the header; "full" adds HOUSE OF AIKYAA underneath (footer).
 * A logo uploaded in Site settings replaces both.
 */
export function Mark({ settings, variant = 'mark' }: { settings: Settings; variant?: 'mark' | 'full' }) {
  if (settings.logo?.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="logo" src={settings.logo.src} alt={settings.siteName} width={settings.logo.width} height={settings.logo.height} />
  }
  return <span className={`logo-m logo-${variant}`} role="img" aria-label={settings.siteName || 'House of Aikyaa'} />
}
