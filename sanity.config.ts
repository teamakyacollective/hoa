'use client'

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { sanityApiVersion, sanityDataset, sanityProjectId } from './src/lib/env'
import { schemaTypes, singletonIds } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'
import { starterTool } from './src/sanity/StarterTool'
import { enquiriesTool } from './src/sanity/EnquiriesTool'

export default defineConfig({
  name: 'house-of-aikyaa',
  title: 'House of Aikyaa',
  basePath: '/studio',
  // Keep the sign-in token in the browser so the Enquiries tab can prove who is asking.
  auth: { loginMethod: 'token' },
  projectId: sanityProjectId,
  dataset: sanityDataset,
  schema: {
    types: schemaTypes,
    // Pages are single documents: no "create new" or "delete" for them.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonIds.includes(schemaType)),
  },
  document: {
    actions: (input, ctx) => (singletonIds.includes(ctx.schemaType) ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action)) : input),
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: sanityApiVersion }), enquiriesTool(), starterTool()],
})
