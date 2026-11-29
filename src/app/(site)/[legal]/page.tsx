import { PortableText } from '@portabletext/react'
import { notFound } from 'next/navigation'
import { fmtDate } from '@/components/cards'
import { PageHero } from '@/components/ui'
import { getLegalPage, getLegalSlugs, getSettings } from '@/lib/content'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ legal: string }> }

export const dynamicParams = true

export async function generateStaticParams() {
  return (await getLegalSlugs()).map((l) => ({ legal: l.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { legal } = await params
  const [settings, page] = await Promise.all([getSettings(), getLegalPage(legal)])
  if (!page) return {}
  return pageMeta({ settings, title: page.title, path: `/${legal}` })
}

/** Privacy, terms and other simple text pages, written in Sanity under "Legal pages". */
export default async function LegalPage({ params }: Props) {
  const { legal } = await params
  const page = await getLegalPage(legal)
  if (!page) notFound()
  return (
    <>
      <PageHero label={page.title} sh crumb={page.updatedAt ? `Last updated ${fmtDate(page.updatedAt)}` : 'Legal'} title={page.title} />
      <section className="sec wrap" aria-label={page.title}>
        <div className="prose">
          <PortableText value={page.body as never} />
        </div>
      </section>
    </>
  )
}
