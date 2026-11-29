import { Footer } from '@/components/Footer'
import { Mark } from '@/components/Mark'
import { SiteShell } from '@/components/SiteShell'
import { getHiddenItemPaths, getLegalSlugs, getServices, getSettings } from '@/lib/content'
import { hiddenCss } from '@/lib/live'
import { JsonLd, organizationLd, pageMeta, websiteLd } from '@/lib/seo'

export async function generateMetadata() {
  const settings = await getSettings()
  return {
    ...pageMeta({ settings, path: '/' }),
    applicationName: settings.siteName,
    title: { default: settings.seoTitle, template: `%s · ${settings.siteName}` },
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, legal, hiddenItems] = await Promise.all([getSettings(), getServices(), getLegalSlugs(), getHiddenItemPaths()])
  const nav = services.map((s) => ({ slug: s.slug, number: s.number, title: s.title }))
  const hide = hiddenCss(settings, hiddenItems)
  return (
    <>
      {hide && <style>{hide}</style>}
      <SiteShell
        mark={<Mark settings={settings} />}
        services={nav}
        menu={{ ...settings.menu, propertyImage: { src: settings.menu.propertyImage.src, alt: '' } }}
        footer={<Footer settings={settings} services={nav} legal={legal} />}
      >
        {children}
      </SiteShell>
      <JsonLd data={[organizationLd(settings), websiteLd(settings)]} />
    </>
  )
}
