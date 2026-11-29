import { createClient } from 'next-sanity'
import { sanityApiVersion, sanityConfigured, sanityDataset, sanityProjectId } from '../env'

export const client = sanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      // Next.js caches the results; reading fresh data avoids caching a stale copy right after a publish.
      useCdn: false,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
      perspective: 'published',
    })
  : null

/** Fetches from Sanity, cached and refreshed by the Sanity webhook (tag "sanity") or hourly. Returns null when Sanity is not set up yet. */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 3600, tags: ['sanity'] } })
  } catch (err) {
    console.error('[sanity] query failed, using default content', err)
    return null
  }
}
