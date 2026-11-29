import { PortableText, type PortableTextComponents } from '@portabletext/react'
import Link from 'next/link'
import type { PTNode } from '@/content/types'
import type { Img } from '@/lib/img'
import { Pic } from './Pic'

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60)

const textOf = (b: PTNode) => ((b.children as { text?: string }[]) || []).map((c) => c.text || '').join('')

/** The "On this page" list: every Heading 2 in the article. */
export function tocOf(body: PTNode[]) {
  return body.filter((b) => b._type === 'block' && b.style === 'h2').map((b) => ({ id: slugify(textOf(b)), label: textOf(b) }))
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    lede: ({ children }) => <p className="ab-lede">{children}</p>,
    h2: ({ children, value }) => {
      const id = slugify(textOf(value as unknown as PTNode))
      return (
        <h2 id={id} data-sec={id}>
          {children}
        </h2>
      )
    },
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="ab-q">
        <p>{children}</p>
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="ab-ul">{children}</ul>,
    number: ({ children }) => <ol className="ab-ol">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href: string = value?.href || '#'
      return href.startsWith('/') ? (
        <Link className="il" href={href}>
          {children}
        </Link>
      ) : (
        <a className="il" href={href} target="_blank" rel="noopener">
          {children}
        </a>
      )
    },
  },
  types: {
    figure: ({ value }: { value: { image?: Img; caption?: string } }) =>
      value.image ? (
        <figure className="ab-fig">
          <Pic img={value.image} sizes="(max-width: 720px) 100vw, 760px" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      ) : null,
    imagePair: ({ value }: { value: { images?: Img[] } }) => (
      <div className="ab-pair">
        {(value.images || []).map((im, i) => (
          <Pic key={i} img={im} sizes="(max-width: 720px) 50vw, 380px" />
        ))}
      </div>
    ),
    checklist: ({ value }: { value: { title?: string; items?: string[] } }) => (
      <div className="ab-key">
        {value.title && <small>{value.title}</small>}
        <ul>
          {(value.items || []).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    ),
  },
}

export function ArticleBody({ body }: { body: PTNode[] }) {
  return <PortableText value={body as never} components={components} />
}
