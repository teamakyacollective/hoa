'use client'

import { Box, Button, Card, Checkbox, Flex, Heading, Stack, Text } from '@sanity/ui'
import { useState } from 'react'
import { definePlugin, useClient } from 'sanity'
import { sanityApiVersion } from '../lib/env'
import { buildStarterDocs } from './starter'

function StarterTool() {
  const client = useClient({ apiVersion: sanityApiVersion })
  const [overwrite, setOverwrite] = useState(false)
  const [busy, setBusy] = useState(false)
  const [log, setLog] = useState<string[]>([])
  const say = (m: string) => setLog((l) => [...l.slice(-12), m])

  async function run() {
    if (overwrite && !window.confirm('This replaces the pages, services and samples with the built-in text. Your edits to them will be lost. Continue?')) return
    setBusy(true)
    setLog([])
    try {
      const uploaded = new Map<string, string>()
      const docs = await buildStarterDocs(async (src) => {
        if (uploaded.has(src)) return uploaded.get(src)!
        const blob = await (await fetch(src)).blob()
        const asset = await client.assets.upload('image', blob, { filename: src.split('/').pop() })
        uploaded.set(src, asset._id)
        return asset._id
      }, say)
      say(`Saving ${docs.length} documents…`)
      const tx = client.transaction()
      for (const d of docs) {
        if (overwrite) tx.createOrReplace(d)
        else tx.createIfNotExists(d)
      }
      await tx.commit()
      say(`Done. ${docs.length} documents ${overwrite ? 'replaced' : 'created (existing ones were left as they were)'}. Open "Content" to edit them.`)
    } catch (e) {
      say(`Something went wrong: ${e instanceof Error ? e.message : String(e)}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Box padding={5} style={{ maxWidth: 640 }}>
      <Stack space={5}>
        <Heading size={3}>Load starter content</Heading>
        <Text muted>
          Copies the website&apos;s current text and photos into the Studio: all pages, Site settings, the 9 services, and the sample case study and
          article (marked as samples, hidden at launch). Run it once. It never touches documents that already exist unless you tick the box below.
        </Text>
        <Card padding={3} radius={2} tone="caution" border>
          <Flex align="center" gap={3}>
            <Checkbox id="ow" checked={overwrite} onChange={(e) => setOverwrite(e.currentTarget.checked)} />
            <Text size={1}>
              <label htmlFor="ow">Replace existing documents with the built-in text (loses edits)</label>
            </Text>
          </Flex>
        </Card>
        <Box>
          <Button text={busy ? 'Working…' : 'Load starter content'} tone="primary" onClick={run} disabled={busy} />
        </Box>
        {log.length > 0 && (
          <Card padding={4} radius={2} tone="transparent" border>
            <Stack space={3}>
              {log.map((l, i) => (
                <Text key={i} size={1}>
                  {l}
                </Text>
              ))}
            </Stack>
          </Card>
        )}
      </Stack>
    </Box>
  )
}

export const starterTool = definePlugin({
  name: 'starter-content',
  tools: [{ name: 'starter', title: 'Load starter content', component: StarterTool }],
})
