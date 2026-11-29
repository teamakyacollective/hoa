export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '7m31959u'
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const sanityApiVersion = '2025-02-19'
export const sanityConfigured = Boolean(sanityProjectId)

/** Placeholder cards ("[Name]", sample case study, sample article) show until this is set to "false". */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== 'false'
