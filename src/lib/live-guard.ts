import 'server-only'
import { notFound } from 'next/navigation'
import { getSettings } from './content'
import { isLive, type LiveKey } from './live'

/** Shows "page not found" for a section switched off in Site settings > Hide pages. */
export async function requireLive(key: LiveKey) {
  if (!isLive(await getSettings(), key)) notFound()
}
