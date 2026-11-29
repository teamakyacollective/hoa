import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleBody, tocOf } from '@/components/ArticleBody'
import { Share, Toc } from '@/components/ArticleBits'
import { ArticleCard, catLabel, fmtDate } from '@/components/cards'
import { Newsletter } from '@/components/Newsletter'
import { Pic } from '@/components/Pic'
import { plain, rich } from '@/components/Rich'
import { CtaCard, FaqList, JHead } from '@/components/ui'
import { getArticle, getArticles, getPage, getSettings } from '@/lib/content'
import { showPlaceholders } from '@/lib/env'
import { abs, breadcrumbLd, faqLd, JsonLd, pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getArticles()).filter((a) => !a.placeholder).map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [settings, a] = await Promise.all([getSettings(), getArticle(slug)])
  if (!a) return {}
  return pageMeta({
    settings,
    title: a.seo.title || plain(a.title),
    description: a.seo.description || a.excerpt,
    path: `/journal/${a.slug}`,
    image: a.heroImage,
    type: 'article',
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
    section: catLabel(a.category),
    keywords: a.seo.keywords,
    noindex: a.isSample,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const [settings, jp, a, all] = await Promise.all([getSettings(), getPage('journal'), getArticle(slug), getArticles()])
  if (!a) notFound()

  const url = abs(`/journal/${a.slug}`)
  const title = plain(a.title)
  const toc = [...tocOf(a.body), ...(a.faq.length ? [{ id: 'faq', label: 'Frequently asked questions' }] : [])]
  const others = all.filter((x) => x.slug !== a.slug)
  const picked = a.related.map((s) => others.find((x) => x.slug === s)).filter(Boolean) as typeof all
  const related = [...picked, ...others.filter((x) => x.category === a.category && !picked.includes(x)), ...others].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3)
  const author = a.author
  const authorName = author?.name || (showPlaceholders ? '[Author name]' : '')

  const postLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: a.seo.description || a.excerpt,
    image: [abs(a.heroImage.src)],
    datePublished: a.publishedAt,
    dateModified: a.updatedAt || a.publishedAt,
    author: author ? { '@type': 'Person', name: author.name, jobTitle: author.role || undefined } : { '@type': 'Organization', name: settings.siteName },
    publisher: { '@id': `${abs('/')}#organization` },
    mainEntityOfPage: url,
    articleSection: catLabel(a.category),
    keywords: a.seo.keywords || a.tags.join(', ') || undefined,
    wordCount: undefined,
  }

  return (
    <>
      <section className="ah wrap" aria-label="Article">
        <div className="ah-top">
          <nav className="ah-crumb" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/journal">Journal</Link></li>
              <li>{catLabel(a.category)}</li>
            </ol>
          </nav>
          <h1>{rich(a.title)}</h1>
          <div className="ah-meta">
            <span className="ah-av" aria-hidden="true">
              {author?.image && <Pic img={author.image} sizes="48px" decorative />}
            </span>
            <span>
              <b>
                By <span className={author ? undefined : 'slot'}>{authorName || settings.siteName}</span>
              </b>
              <small>
                Published <time dateTime={a.publishedAt}>{fmtDate(a.publishedAt)}</time>
                {a.updatedAt && a.updatedAt !== a.publishedAt && (
                  <>
                    {' '}
                    · Updated <time dateTime={a.updatedAt}>{fmtDate(a.updatedAt)}</time>
                  </>
                )}{' '}
                · {a.readingTime} min read
              </small>
            </span>
          </div>
        </div>
        <div className="a2-pano ah-pano fade">
          <Pic img={a.heroImage} sizes="100vw" priority />
        </div>
      </section>

      <section className="sec wrap ab-sec" aria-label="Article body">
        <div className="ab">
          <aside className="ab-rail">
            {toc.length > 1 && <Toc items={toc} />}
            <Share url={url} title={title} label="Share" />
          </aside>
          <article className="ab-body">
            {toc.length > 1 && <Toc items={toc} mobile />}
            <ArticleBody body={a.body} />
            {a.faq.length > 0 && (
              <>
                <h2 id="faq" data-sec="faq">
                  Frequently asked questions
                </h2>
                <FaqList items={a.faq} className="fq-list ab-faq" />
              </>
            )}
            {a.cta && a.cta.label && (
              <div className="ab-cta">
                <div>
                  <small>{a.cta.eyebrow}</small>
                  <b>{a.cta.text}</b>
                </div>
                <Link className="btn" href={a.cta.href || '/contact'}>
                  {a.cta.label} →
                </Link>
              </div>
            )}
            {a.tags.length > 0 && (
              <div className="ab-tags">
                {a.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>

      {(author || showPlaceholders) && (
        <section className="sec wrap" aria-label="Author">
          <div className="au fade">
            <span className="au-av" aria-hidden="true">
              {author?.image ? <Pic img={author.image} sizes="96px" decorative /> : <span>Photo</span>}
            </span>
            <div>
              <small>Written by</small>
              <b className={author ? undefined : 'slot'}>{authorName}</b>
              <span className={author ? undefined : 'slot'}>{author ? author.role : '[Role] at House of Aikyaa'}</span>
              {(author?.bio || !author) && <p className={author ? undefined : 'slot'}>{author ? author.bio : '[Two lines about the author and what they work on.]'}</p>}
            </div>
            <div className="au-share">
              <small>Share this article</small>
              <Share url={url} title={title} />
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="sec wrap" aria-label="Related articles">
          <JHead
            eyebrow="Keep reading"
            heading="Related *articles.*"
            side={
              <Link className="j-link" href="/journal">
                All articles →
              </Link>
            }
          />
          <div className="wk">
            {related.map((r) => (
              <ArticleCard key={r.slug} a={r} />
            ))}
          </div>
        </section>
      )}

      <Newsletter settings={settings} p={jp} />
      <CtaCard settings={settings} />
      <JsonLd
        data={[
          postLd,
          breadcrumbLd([{ name: 'Journal', path: '/journal' }, { name: title, path: `/journal/${a.slug}` }]),
          faqLd(a.faq),
        ]}
      />
    </>
  )
}
