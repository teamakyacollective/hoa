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
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createClient } from '@sanity/client'
import { buildStarterDocs } from '../src/sanity/starter'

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

const IMG_DIR = path.join(process.cwd(), 'public')

async function upload(src: string) {
  if (DRY) return `image-dry-${path.basename(src)}`
  const doc = await client.assets.upload('image', readFileSync(path.join(IMG_DIR, src)), { filename: path.basename(src) })
  return doc._id
}

async function main() {
  console.log(`Sanity project ${projectId}, dataset ${dataset}${DRY ? ' (dry run)' : ''}${FORCE ? ' (overwrite)' : ''}`)
  const docs = await buildStarterDocs(upload, (m) => console.log(`  ${m}`))
  if (DRY) {
    for (const d of docs) console.log(`  ${d._type} ${d._id} (${JSON.stringify(d).length} bytes)`)
    console.log(`${docs.length} documents would be written.`)
    return
  }

  const tx = client.transaction()
  for (const d of docs) {
    if (FORCE) tx.createOrReplace(d)
    else tx.createIfNotExists(d)
  }
  await tx.commit()
  console.log(`Done: ${docs.length} documents ${FORCE ? 'written' : 'created where missing'}. Open /studio to edit them.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
