'use client'

import { Badge, Box, Button, Card, Flex, Heading, Select, Spinner, Stack, Tab, TabList, Text } from '@sanity/ui'
import { useCallback, useEffect, useState } from 'react'
import { definePlugin, useClient } from 'sanity'
import { sanityApiVersion } from '../lib/env'

type Message = {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  city: string | null
  topic: string | null
  business: string | null
  message: string
  preferred_contact: string | null
  source_page: string | null
  status: string
}
type Signup = { id: string; created_at: string; email: string; source: string | null }

const when = (d: string) => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
const TONE: Record<string, 'primary' | 'positive' | 'default'> = { new: 'primary', replied: 'positive', closed: 'default' }

function csv(rows: Record<string, unknown>[], name: string) {
  if (!rows.length) return
  const cols = Object.keys(rows[0])
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const text = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }))
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
}

function EnquiriesTool() {
  const client = useClient({ apiVersion: sanityApiVersion })
  const token = client.config().token
  const [tab, setTab] = useState<'messages' | 'signups'>('messages')
  const [filter, setFilter] = useState('all')
  const [data, setData] = useState<{ messages: Message[]; signups: Signup[] } | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const call = useCallback(
    (init?: RequestInit) =>
      fetch('/api/enquiries', { ...init, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } }).then(async (r) => {
        const j = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(j.error || `Error ${r.status}`)
        return j
      }),
    [token],
  )

  const load = useCallback(() => {
    setLoading(true)
    setError('')
    call()
      .then(setData)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [call])

  useEffect(load, [load])

  async function setStatus(id: string, status: string) {
    setData((d) => d && { ...d, messages: d.messages.map((m) => (m.id === id ? { ...m, status } : m)) })
    await call({ method: 'PATCH', body: JSON.stringify({ id, status }) }).catch((e: Error) => setError(e.message))
  }

  const messages = (data?.messages || []).filter((m) => filter === 'all' || m.status === filter)
  const newCount = (data?.messages || []).filter((m) => m.status === 'new').length

  return (
    <Box padding={[3, 4, 5]} style={{ maxWidth: 900 }}>
      <Stack space={4}>
        <Flex align="center" justify="space-between" gap={3} wrap="wrap">
          <Heading size={3}>Enquiries</Heading>
          <Flex gap={2}>
            <Button text="Refresh" mode="ghost" onClick={load} disabled={loading} />
            <Button
              text="Download CSV"
              mode="ghost"
              disabled={!data}
              onClick={() => (tab === 'messages' ? csv(data!.messages, 'contact-messages') : csv(data!.signups, 'newsletter-signups'))}
            />
          </Flex>
        </Flex>

        <TabList space={2}>
          <Tab id="t-m" aria-controls="p-m" label={`Messages${newCount ? ` (${newCount} new)` : ''}`} selected={tab === 'messages'} onClick={() => setTab('messages')} />
          <Tab id="t-s" aria-controls="p-s" label={`Newsletter (${data?.signups.length ?? 0})`} selected={tab === 'signups'} onClick={() => setTab('signups')} />
        </TabList>

        {error && (
          <Card padding={3} radius={2} tone="critical" border>
            <Text size={1}>{error}</Text>
          </Card>
        )}
        {loading && !data && <Spinner muted />}

        {data && tab === 'messages' && (
          <Stack space={3} id="p-m">
            <Box style={{ maxWidth: 220 }}>
              <Select value={filter} onChange={(e) => setFilter(e.currentTarget.value)}>
                <option value="all">All messages</option>
                <option value="new">New</option>
                <option value="replied">Replied</option>
                <option value="closed">Closed</option>
              </Select>
            </Box>
            {!messages.length && <Text muted>No messages yet.</Text>}
            {messages.map((m) => (
              <Card key={m.id} padding={4} radius={3} shadow={1}>
                <Stack space={3}>
                  <Flex justify="space-between" align="flex-start" gap={3} wrap="wrap">
                    <Stack space={2}>
                      <Text weight="semibold">{m.name}</Text>
                      <Text size={1} muted>
                        {when(m.created_at)}
                        {m.topic ? ` · ${m.topic}` : ''}
                        {m.city ? ` · ${m.city}` : ''}
                      </Text>
                    </Stack>
                    <Flex gap={2} align="center">
                      <Badge tone={TONE[m.status] || 'default'}>{m.status}</Badge>
                      <Select fontSize={1} padding={2} value={m.status} onChange={(e) => setStatus(m.id, e.currentTarget.value)}>
                        <option value="new">New</option>
                        <option value="replied">Replied</option>
                        <option value="closed">Closed</option>
                      </Select>
                    </Flex>
                  </Flex>
                  <Text size={2} style={{ whiteSpace: 'pre-wrap' }}>
                    {m.message}
                  </Text>
                  <Text size={1} muted>
                    <a href={`mailto:${m.email}`}>{m.email}</a>
                    {m.phone ? (
                      <>
                        {' · '}
                        <a href={`tel:${m.phone}`}>{m.phone}</a>
                      </>
                    ) : null}
                    {m.business ? ` · ${m.business}` : ''}
                    {m.preferred_contact ? ` · Prefers ${m.preferred_contact}` : ''}
                  </Text>
                </Stack>
              </Card>
            ))}
          </Stack>
        )}

        {data && tab === 'signups' && (
          <Card id="p-s" radius={3} shadow={1}>
            {!data.signups.length && (
              <Box padding={4}>
                <Text muted>No sign-ups yet.</Text>
              </Box>
            )}
            {data.signups.map((s, i) => (
              <Flex key={s.id} padding={3} justify="space-between" gap={3} style={i ? { borderTop: '1px solid var(--card-border-color)' } : undefined}>
                <Text size={1}>{s.email}</Text>
                <Text size={1} muted>
                  {when(s.created_at)}
                </Text>
              </Flex>
            ))}
          </Card>
        )}
      </Stack>
    </Box>
  )
}

export const enquiriesTool = definePlugin({
  name: 'enquiries',
  tools: [{ name: 'enquiries', title: 'Enquiries', component: EnquiriesTool }],
})
