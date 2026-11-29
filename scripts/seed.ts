/**
 * Copies the site's built-in content into Sanity, so everything shows up in the Studio ready to edit.
 *
 *   SANITY_API_WRITE_TOKEN=... npm run seed            # creates documents that do not exist yet
 *   SANITY_API_WRITE_TOKEN=... npm run seed -- --force # overwrites them with the built-in content
 *   npm run seed -- --dry                              # shows what would be written, sends nothing
 *
 * Run it on your own computer. The write token is created at sanity.io/manage > API > Tokens (Editor).
 * It is only needed here: never add it to Vercel.
 */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { createClient } from '@sanity/client'
import { pageDefaults } from '../src/content/pages'
import { sampleArticle, sampleProject, services } from '../src/content/collections'

const args = new Set(process.argv.slice(2))
const DRY = args.has('--dry')
const FORCE = args.has('--force')

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '7m31959u'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!DRY && !token) {
  console.error('Missing SANITY_API_WRITE_TOKEN. Create an Editor token at sanity.io/manage > API > Tokens, then run:\n  SANITY_API_WRITE_TOKEN=xxxx npm run seed')
  process.exit(1)
}

const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false })

/* ---------- images: upload /public/img once, reuse the asset ids ---------- */

const IMG_DIR = path.join(process.cwd(), 'public', 'img')
const assets = new Map<string, string>()

async function uploadImages() {
  for (const file of readdirSync(IMG_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
    if (DRY) {
      assets.set(`/img/${file}`, `image-dry-${file}`)
      continue
    }
    const doc = await client.assets.upload('image', readFileSync(path.join(IMG_DIR, file)), { filename: file })
    assets.set(`/img/${file}`, doc._id)
    console.log(`  photo ${file}`)
  }
}

/* ---------- turn the site's content shapes into Sanity values ---------- */

let k = 0
const newKey = () => `s${(++k).toString(36)}${Math.random().toString(36).slice(2, 6)}`

const isImg = (v: unknown): v is { src: string; alt: string } => !!v && typeof v === 'object' && 'src' in v && 'width' in v

function toSanity(v: unknown): unknown {
  if (isImg(v)) {
    const ref = assets.get(v.src.split('?')[0])
    if (!ref) return undefined
    return { _type: 'image', asset: { _type: 'reference', _ref: ref }, ...(v.alt ? { alt: v.alt } : {}) }
  }
  if (Array.isArray(v)) {
    return v
      .map((item) => {
        const out = toSanity(item)
        if (out && typeof out === 'object' && !Array.isArray(out) && !('_key' in out)) return { _key: newKey(), ...out }
        return out
      })
      .filter((x) => x !== undefined && x !== null)
  }
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(v)) {
      const s = toSanity(val)
      if (s !== undefined && s !== null) out[key] = s
    }
    return out
  }
  return v
}

const ref = (id: string) => ({ _type: 'reference', _ref: id, _key: newKey() })
const slug = (current: string) => ({ _type: 'slug', current })
const serviceId = (s: string) => `service-${s}`

/* ---------- documents ---------- */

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

function buildDocs() {
  const docs: Record<string, unknown>[] = []

  for (const [key, id] of Object.entries(SINGLETON_IDS)) {
    docs.push({ _id: id, _type: id, ...(toSanity(pageDefaults[key as keyof typeof pageDefaults]) as object) })
  }

  for (const s of services) {
    const { slug: s_slug, related, work, ...rest } = s
    docs.push({
      _id: serviceId(s_slug),
      _type: 'service',
      ...(toSanity(rest) as object),
      slug: slug(s_slug),
      work: { eyebrow: work.eyebrow, heading: work.heading },
      related: related.map((r) => ref(serviceId(r))),
    })
  }

  {
    const { slug: p_slug, services: svc, placeholder, ...rest } = sampleProject
    void placeholder
    docs.push({
      _id: `project-${p_slug}`,
      _type: 'project',
      ...(toSanity(rest) as object),
      slug: slug(p_slug),
      services: svc.map((s) => ref(serviceId(s))),
      isSample: true,
    })
  }

  {
    const { slug: a_slug, related, author, readingTime, placeholder, ...rest } = sampleArticle
    void author, readingTime, placeholder, related
    docs.push({
      _id: `article-${a_slug}`,
      _type: 'article',
      ...(toSanity(rest) as object),
      slug: slug(a_slug),
      isSample: true,
    })
  }

  return docs
}

async function main() {
  console.log(`Sanity project ${projectId}, dataset ${dataset}${DRY ? ' (dry run)' : ''}${FORCE ? ' (overwrite)' : ''}`)
  console.log('Uploading photos…')
  await uploadImages()

  const docs = buildDocs()
  if (DRY) {
    for (const d of docs) console.log(`  ${d._type} ${d._id} (${JSON.stringify(d).length} bytes)`)
    console.log(`${docs.length} documents would be written.`)
    return
  }

  const tx = client.transaction()
  for (const d of docs) {
    if (FORCE) tx.createOrReplace(d as { _id: string; _type: string })
    else tx.createIfNotExists(d as { _id: string; _type: string })
  }
  await tx.commit()
  console.log(`Done: ${docs.length} documents ${FORCE ? 'written' : 'created where missing'}. Open /studio to edit them.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
