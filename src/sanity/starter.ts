/**
 * Builds the starter Sanity documents from the site's built-in content (pages, 9 services, sample case
 * study and article). Used by the "Load starter content" tool in the Studio and by `npm run seed`.
 */
import { pageDefaults } from '../content/pages'
import { clientLogos, sampleArticle, sampleProject, services } from '../content/collections'

export type StarterDoc = { _id: string; _type: string; [k: string]: unknown }
type Uploader = (src: string) => Promise<string>

const SINGLETON_IDS: Record<keyof typeof pageDefaults, string> = {
  settings: 'siteSettings',
  home: 'homePage',
  about: 'aboutPage',
  whatWeDo: 'whatWeDoPage',
  property: 'propertyPage',
  experiences: 'experiencesPage',
  work: 'workPage',
  journal: 'journalPage',
  contact: 'contactPage',
}

const isImg = (v: unknown): v is { src: string; alt: string } => !!v && typeof v === 'object' && 'src' in v && 'width' in v

let k = 0
const newKey = () => `s${(++k).toString(36)}${Math.random().toString(36).slice(2, 6)}`

function collectImages(v: unknown, out: Set<string>) {
  if (isImg(v)) out.add(v.src.split('?')[0])
  else if (Array.isArray(v)) v.forEach((x) => collectImages(x, out))
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => collectImages(x, out))
}

function convert(v: unknown, assets: Map<string, string>): unknown {
  if (isImg(v)) {
    const ref = assets.get(v.src.split('?')[0])
    if (!ref) return undefined
    return { _type: 'image', asset: { _type: 'reference', _ref: ref }, ...(v.alt ? { alt: v.alt } : {}) }
  }
  if (Array.isArray(v)) {
    return v
      .map((item) => {
        const out = convert(item, assets)
        if (out && typeof out === 'object' && !Array.isArray(out) && !('_key' in out)) return { _key: newKey(), ...out }
        return out
      })
      .filter((x) => x !== undefined && x !== null)
  }
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(v)) {
      const s = convert(val, assets)
      if (s !== undefined && s !== null) out[key] = s
    }
    return out
  }
  return v
}

const ref = (id: string) => ({ _type: 'reference', _ref: id, _key: newKey() })
const slug = (current: string) => ({ _type: 'slug', current })
const serviceId = (s: string) => `service-${s}`

/** Everything the starter content contains, before images are uploaded. */
function sources() {
  const { slug: pSlug, services: pServices, placeholder: _pp, ...project } = sampleProject
  const { slug: aSlug, related: _ar, author: _au, readingTime: _rt, placeholder: _ap, ...article } = sampleArticle
  void _pp, _ar, _au, _rt, _ap
  return { project: { pSlug, pServices, project }, article: { aSlug, article } }
}

export async function buildStarterDocs(upload: Uploader, onProgress: (msg: string) => void = () => {}): Promise<StarterDoc[]> {
  const src = sources()
  const all = new Set<string>()
  collectImages([pageDefaults, services, src.project.project, src.article.article, clientLogos], all)

  const assets = new Map<string, string>()
  let i = 0
  for (const s of all) {
    onProgress(`Uploading photo ${++i} of ${all.size}`)
    assets.set(s, await upload(s))
  }

  const docs: StarterDoc[] = []
  for (const [key, id] of Object.entries(SINGLETON_IDS)) {
    docs.push({ _id: id, _type: id, ...(convert(pageDefaults[key as keyof typeof pageDefaults], assets) as object) })
  }
  for (const s of services) {
    const { slug: sSlug, related, work, ...rest } = s
    docs.push({
      _id: serviceId(sSlug),
      _type: 'service',
      ...(convert(rest, assets) as object),
      slug: slug(sSlug),
      work: { eyebrow: work.eyebrow, heading: work.heading },
      related: related.map((r) => ref(serviceId(r))),
    })
  }
  docs.push({
    _id: `project-${src.project.pSlug}`,
    _type: 'project',
    ...(convert(src.project.project, assets) as object),
    slug: slug(src.project.pSlug),
    services: src.project.pServices.map((s) => ref(serviceId(s))),
    isSample: true,
  })
  docs.push({
    _id: `article-${src.article.aSlug}`,
    _type: 'article',
    ...(convert(src.article.article, assets) as object),
    slug: slug(src.article.aSlug),
    isSample: true,
  })
  clientLogos.forEach((l, i) => {
    const { placeholder: _p, url, ...rest } = l
    void _p
    docs.push({ _id: `clientLogo-${i + 1}`, _type: 'clientLogo', ...(convert(rest, assets) as object), ...(url ? { url } : {}), order: i + 1 })
  })
  return docs
}
