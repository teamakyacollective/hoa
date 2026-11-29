import type { Settings } from '@/lib/content'

/** The wordmark. Uses the uploaded logo from Site settings when there is one. */
export function Mark({ settings }: { settings: Settings }) {
  if (settings.logo?.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="logo" src={settings.logo.src} alt={settings.siteName} width={settings.logo.width} height={settings.logo.height} />
  }
  return (
    <>
      <span className="dot" aria-hidden="true">
        a
      </span>
      <span>
        House of <em>Aikyaa</em>
      </span>
    </>
  )
}
