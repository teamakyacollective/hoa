import { defineArrayMember, defineField, defineType } from 'sanity'
import { pageDefaults } from '../../content/pages'
import { ICON_NAMES } from '../../components/icons'
import { imageField, inferFields, type Hints } from './infer'
import { services as defaultServices } from '../../content/collections'

/* the service page shape, used to infer its section fields */
const pageServiceShape = defaultServices[0]

const TINTS = ['peach', 'sage', 'butter', 'blush', 'mist']
const RICH_HELP = 'Wrap words in *stars* for the italic accent. A new line starts a new line.'

/* ---------------- singletons (one document each) ---------------- */

const hints: Hints = {
  'settings.hidePages': defineField({
    name: 'hidePages',
    title: 'Hide pages',
    description:
      'Turn a switch on and publish to take that page off the website: it disappears from the menu, footer, buttons and Google, and its address shows "page not found". Turn it off and publish to bring the page back. The Home page is always live.',
    type: 'object',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({ name: 'about', title: 'Hide About', type: 'boolean', initialValue: false }),
      defineField({ name: 'whatWeDo', title: 'Hide What we do (and all 9 service pages)', type: 'boolean', initialValue: false }),
      defineField({ name: 'property', title: 'Hide Property Management', type: 'boolean', initialValue: false }),
      defineField({ name: 'experiences', title: 'Hide Experiences', type: 'boolean', initialValue: false }),
      defineField({ name: 'work', title: 'Hide Work (and case studies)', type: 'boolean', initialValue: false }),
      defineField({ name: 'journal', title: 'Hide Journal (and articles)', type: 'boolean', initialValue: false }),
      defineField({ name: 'contact', title: 'Hide Contact', type: 'boolean', initialValue: false }),
    ],
  }),
  'settings.logo': imageField('logo', 'Logo (leave empty to use the text wordmark)'),
  'about.stats': defineField({
    name: 'stats',
    title: 'Numbers (real figures only; the section hides until you add them)',
    type: 'array',
    of: [{ type: 'object', name: 'stat', fields: [defineField({ name: 'value', type: 'string' }), defineField({ name: 'label', type: 'string' })], preview: { select: { title: 'value', subtitle: 'label' } } }],
  }),
  'experiences.moments.gallery': defineField({
    name: 'gallery',
    title: 'Photos from past experiences',
    type: 'array',
    of: [imageField('image', 'Photo')],
    options: { layout: 'grid' },
  }),
}

const SETTINGS_HELP: Record<string, string> = {
  email: 'Shown in the footer, contact page and contact cards.',
  phone: 'Include the country code, e.g. +91 98xxx xxxxx.',
  whatsapp: 'Number for WhatsApp, digits only with country code, e.g. 9198xxxxxxxx.',
  serviceArea: 'Answers "Where do you work?" in the FAQs.',
  feeApproach: 'Answers "How are fees structured?" on What we do.',
  propertyFeeModel: 'Answers "How are fees structured?" on Property management.',
  meetingApproach: 'Answers "Do we need to meet in person?" on Contact.',
  responseTime: 'e.g. "two working days". Shown under the contact form.',
  newsletterFrequency: 'e.g. "One short note a month." Shown beside the newsletter form.',
}

const SINGLETONS: { key: keyof typeof pageDefaults; id: string; title: string }[] = [
  { key: 'settings', id: 'siteSettings', title: 'Site settings' },
  { key: 'home', id: 'homePage', title: 'Home page' },
  { key: 'about', id: 'aboutPage', title: 'About page' },
  { key: 'whatWeDo', id: 'whatWeDoPage', title: 'What we do page' },
  { key: 'property', id: 'propertyPage', title: 'Property management page' },
  { key: 'experiences', id: 'experiencesPage', title: 'Experiences page' },
  { key: 'work', id: 'workPage', title: 'Work page' },
  { key: 'journal', id: 'journalPage', title: 'Journal page' },
  { key: 'contact', id: 'contactPage', title: 'Contact page' },
]

export const singletons = SINGLETONS.map(({ key, id, title }) => {
  const fields = inferFields(pageDefaults[key] as Record<string, unknown>, key, hints).map((f) =>
    key === 'settings' && SETTINGS_HELP[f.name] ? { ...f, description: SETTINGS_HELP[f.name] } : f,
  )
  return defineType({ name: id, title, type: 'document', fields, preview: { select: { id: '_id' }, prepare: () => ({ title }) } })
})
export const singletonIds = SINGLETONS.map((s) => s.id)

/* ---------------- shared building blocks ---------------- */

const seo = defineField({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: 'title', title: 'Page title for Google (leave empty to use the title)', type: 'string', validation: (r) => r.max(70) }),
    defineField({ name: 'description', title: 'Description for Google (about 150 characters)', type: 'text', rows: 3, validation: (r) => r.max(180) }),
    imageField('image', 'Social share image (defaults to the hero photo)'),
  ],
})

const slug = (source = 'title') =>
  defineField({ name: 'slug', title: 'Web address (slug)', type: 'slug', options: { source, maxLength: 80 }, validation: (r) => r.required() })

const order = defineField({ name: 'order', title: 'Order (lower shows first)', type: 'number' })

const titleText = (name = 'items', title = 'Items') =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{ type: 'object', fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'text', type: 'text', rows: 2 })] }],
  })

const valueLabel = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{ type: 'object', fields: [defineField({ name: 'value', type: 'string' }), defineField({ name: 'label', type: 'string' })], preview: { select: { title: 'value', subtitle: 'label' } } }],
  })

/* ---------------- article body (rich text) ---------------- */

const richBody = defineField({
  name: 'body',
  title: 'Article text',
  type: 'array',
  description: 'Use "Heading 2" for main sections: they build the "On this page" menu. The first paragraph can use the "Lede" style.',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Lede (large intro)', value: 'lede' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Pull quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullets', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [defineField({ name: 'href', title: 'Address (e.g. /what-we-do/menu-engineering or https://…)', type: 'string' })],
          },
        ],
      },
    }),
    defineArrayMember({
      name: 'figure',
      title: 'Photo with caption',
      type: 'object',
      fields: [imageField('image', 'Photo'), defineField({ name: 'caption', type: 'string' })],
      preview: { select: { media: 'image', title: 'caption' } },
    }),
    defineArrayMember({
      name: 'imagePair',
      title: 'Two photos side by side',
      type: 'object',
      fields: [defineField({ name: 'images', type: 'array', of: [imageField('image', 'Photo')], validation: (r) => r.length(2) })],
      preview: { prepare: () => ({ title: 'Two photos' }) },
    }),
    defineArrayMember({
      name: 'checklist',
      title: 'Checklist box',
      type: 'object',
      fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'items', type: 'array', of: [{ type: 'string' }] })],
    }),
  ],
})

/* ---------------- collections ---------------- */

const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    { name: 'card', title: 'Cards & menus', default: true },
    { name: 'page', title: 'Service page' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'hidden', title: 'Hide this page', description: 'Turn on and publish to take this page off the website (menus, links and Google). Turn off to bring it back.', type: 'boolean', initialValue: false, group: ['card', 'page', 'seo'] }),
    defineField({ name: 'title', type: 'string', group: 'card', validation: (r) => r.required() }),
    slug(),
    defineField({ name: 'number', title: 'Number (01 to 09)', type: 'string', group: 'card' }),
    defineField({ name: 'shortTitle', title: 'Short title', type: 'string', group: 'card' }),
    defineField({ name: 'cardBlurb', title: 'One line for service cards', type: 'string', group: 'card' }),
    defineField({ name: 'homeBlurb', title: 'One line for the homepage grid', type: 'string', group: 'card' }),
    { ...imageField('cardImage', 'Card photo'), group: 'card' },
    defineField({ name: 'icon', type: 'string', options: { list: ICON_NAMES }, group: 'card' }),
    defineField({ name: 'tint', type: 'string', options: { list: TINTS }, group: 'card' }),
    defineField({ name: 'isCore', title: 'Core specialism', type: 'boolean', group: 'card' }),
    defineField({ name: 'heroTitle', title: 'Page title', type: 'text', rows: 2, description: RICH_HELP, group: 'page' }),
    defineField({ name: 'heroLede', title: 'Intro', type: 'text', rows: 2, group: 'page' }),
    defineField({ name: 'heroCta', title: 'Button label', type: 'string', group: 'page' }),
    { ...imageField('heroImage', 'Hero photo'), group: 'page' },
    ...inferFields(
      { create: pageServiceShape.create, outcomes: pageServiceShape.outcomes, included: pageServiceShape.included, steps: pageServiceShape.steps, work: { eyebrow: '', heading: 'x' }, audience: pageServiceShape.audience },
      'service',
    ).map((f) => ({ ...f, group: 'page' })),
    defineField({ name: 'related', title: 'Related services', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }], validation: (r) => r.max(3), group: 'page' }),
    { ...seo, group: 'seo' },
  ],
  orderings: [{ title: 'Number', name: 'num', by: [{ field: 'number', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'number', media: 'cardImage', hidden: 'hidden' }, prepare: ({ hidden, subtitle, ...v }) => ({ ...v, subtitle: hidden ? `Hidden · ${subtitle || ''}` : subtitle }) },
})

const project = defineType({
  name: 'project',
  title: 'Project / case study',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'story', title: 'Case study' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'hidden', title: 'Hide this page', description: 'Turn on and publish to take this page off the website (menus, links and Google). Turn off to bring it back.', type: 'boolean', initialValue: false, group: ['basics', 'story', 'seo'] }),
    defineField({ name: 'title', type: 'text', rows: 2, description: RICH_HELP, group: 'basics', validation: (r) => r.required() }),
    defineField({ name: 'cardTitle', title: 'Short name for cards', type: 'string', group: 'basics' }),
    slug('cardTitle'),
    defineField({ name: 'category', type: 'string', group: 'basics', options: { list: [{ title: 'Consulting', value: 'consulting' }, { title: 'Experiences & events', value: 'experiences' }, { title: 'Property management', value: 'property' }] }, validation: (r) => r.required() }),
    defineField({ name: 'tag', title: 'Card tag (e.g. Event, Workshop)', type: 'string', group: 'basics' }),
    defineField({ name: 'client', type: 'string', group: 'basics' }),
    defineField({ name: 'location', type: 'string', group: 'basics' }),
    defineField({ name: 'year', type: 'string', group: 'basics' }),
    defineField({ name: 'duration', type: 'string', group: 'basics' }),
    defineField({ name: 'engagement', title: 'Engagement (e.g. End to end)', type: 'string', group: 'basics' }),
    defineField({ name: 'excerpt', title: 'Summary', type: 'text', rows: 3, group: 'basics' }),
    { ...imageField('heroImage', 'Hero photo'), group: 'basics' },
    { ...imageField('cardImage', 'Card photo (defaults to hero photo)'), group: 'basics' },
    defineField({ name: 'featured', title: 'Feature on the Work page', type: 'boolean', group: 'basics' }),
    defineField({ name: 'isSample', title: 'Sample (hidden at launch)', type: 'boolean', group: 'basics' }),
    defineField({ name: 'publishedAt', type: 'date', group: 'basics' }),
    defineField({ name: 'services', title: 'Services involved', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }], group: 'basics' }),
    { ...valueLabel('highlights', 'Three results for the featured card'), group: 'basics' },
    defineField({
      name: 'overview', type: 'object', group: 'story', options: { collapsible: true },
      fields: [
        defineField({ name: 'lede', type: 'text', rows: 2 }),
        defineField({ name: 'text', type: 'text', rows: 4 }),
        defineField({ name: 'facts', title: 'Key facts', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', type: 'string' }), defineField({ name: 'value', type: 'string' })], preview: { select: { title: 'label', subtitle: 'value' } } }] }),
      ],
    }),
    defineField({
      name: 'challenge', type: 'object', group: 'story', options: { collapsible: true },
      fields: [
        defineField({ name: 'heading', type: 'string', description: RICH_HELP }),
        defineField({ name: 'points', type: 'array', of: [{ type: 'string' }] }),
        titleText('goals', 'Goals'),
      ],
    }),
    defineField({
      name: 'approach', type: 'array', group: 'story',
      of: [{ type: 'object', fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'text', type: 'text', rows: 2 }), defineField({ name: 'icon', type: 'string', options: { list: ICON_NAMES } })] }],
    }),
    defineField({
      name: 'phases', title: 'Process phases', type: 'array', group: 'story',
      of: [{ type: 'object', fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'timing', type: 'string' }), imageField('image', 'Photo'), defineField({ name: 'points', type: 'array', of: [{ type: 'string' }] })], preview: { select: { title: 'title', subtitle: 'timing', media: 'image' } } }],
    }),
    defineField({
      name: 'details', title: 'Experience details', type: 'object', group: 'story', options: { collapsible: true },
      fields: [
        defineField({ name: 'eyebrow', type: 'string' }),
        defineField({ name: 'heading', type: 'string', description: RICH_HELP }),
        defineField({ name: 'items', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', type: 'string' }), defineField({ name: 'title', type: 'string' }), defineField({ name: 'text', type: 'text', rows: 2 }), imageField('image', 'Photo')], preview: { select: { title: 'title', subtitle: 'label', media: 'image' } } }] }),
      ],
    }),
    defineField({
      name: 'execution', type: 'object', group: 'story', options: { collapsible: true },
      fields: [valueLabel('stats', 'Numbers'), defineField({ name: 'gallery', type: 'array', of: [imageField('image', 'Photo')], options: { layout: 'grid' } })],
    }),
    defineField({
      name: 'results', type: 'object', group: 'story', options: { collapsible: true },
      fields: [
        valueLabel('stats', 'Result numbers'),
        defineField({ name: 'beforeAfter', title: 'Before and after', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', type: 'string' }), defineField({ name: 'before', type: 'string' }), defineField({ name: 'after', type: 'string' })], preview: { select: { title: 'label' } } }] }),
      ],
    }),
    defineField({
      name: 'quote', title: 'Client quote', type: 'object', group: 'story', options: { collapsible: true },
      fields: [defineField({ name: 'text', type: 'text', rows: 3 }), defineField({ name: 'name', type: 'string' }), defineField({ name: 'role', type: 'string' }), imageField('image', 'Photo')],
    }),
    { ...titleText('learnings', 'Learnings'), group: 'story' },
    defineField({
      name: 'credits', type: 'object', group: 'story', options: { collapsible: true },
      fields: ['team', 'partners'].map((n) =>
        defineField({ name: n, type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'role', type: 'string' }), defineField({ name: 'name', type: 'string' })], preview: { select: { title: 'role', subtitle: 'name' } } }] }),
      ),
    }),
    { ...seo, group: 'seo' },
  ],
  preview: { select: { title: 'cardTitle', subtitle: 'tag', media: 'heroImage', hidden: 'hidden' }, prepare: ({ hidden, subtitle, ...v }) => ({ ...v, subtitle: hidden ? `Hidden · ${subtitle || ''}` : subtitle }) },
})

const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'bio', title: 'Two lines about the author', type: 'text', rows: 3 }),
    imageField('image', 'Photo'),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'image' } },
})

const article = defineType({
  name: 'article',
  title: 'Journal article',
  type: 'document',
  groups: [
    { name: 'content', title: 'Article', default: true },
    { name: 'extras', title: 'FAQ, tags & links' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'hidden', title: 'Hide this page', description: 'Turn on and publish to take this page off the website (menus, links and Google). Turn off to bring it back.', type: 'boolean', initialValue: false, group: ['content', 'extras', 'seo'] }),
    defineField({ name: 'title', type: 'text', rows: 2, description: RICH_HELP, group: 'content', validation: (r) => r.required() }),
    slug(),
    defineField({ name: 'category', type: 'string', group: 'content', options: { list: [{ title: 'Experiences', value: 'experiences' }, { title: 'Guest experience', value: 'guest-experience' }, { title: 'Property', value: 'property' }, { title: 'Business', value: 'business' }] }, validation: (r) => r.required() }),
    defineField({ name: 'excerpt', title: 'Summary for cards', type: 'text', rows: 2, group: 'content' }),
    { ...imageField('heroImage', 'Hero photo'), group: 'content' },
    defineField({ name: 'author', type: 'reference', to: [{ type: 'author' }], group: 'content' }),
    defineField({ name: 'publishedAt', title: 'Published', type: 'date', group: 'content', validation: (r) => r.required() }),
    defineField({ name: 'updatedAt', title: 'Last updated', type: 'date', group: 'content' }),
    { ...richBody, group: 'content' },
    defineField({ name: 'faq', title: 'Frequently asked questions', type: 'array', group: 'extras', of: [{ type: 'object', fields: [defineField({ name: 'question', type: 'string' }), defineField({ name: 'answer', type: 'text', rows: 3 })], preview: { select: { title: 'question' } } }] }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'extras' }),
    defineField({
      name: 'cta', title: 'Call to action box', type: 'object', group: 'extras', options: { collapsible: true },
      fields: [defineField({ name: 'eyebrow', type: 'string' }), defineField({ name: 'text', type: 'string' }), defineField({ name: 'label', title: 'Button label', type: 'string' }), defineField({ name: 'href', title: 'Link', type: 'string' })],
    }),
    defineField({ name: 'related', title: 'Related articles (leave empty to pick automatically)', type: 'array', of: [{ type: 'reference', to: [{ type: 'article' }] }], validation: (r) => r.max(3), group: 'extras' }),
    defineField({ name: 'isSample', title: 'Sample (hidden at launch)', type: 'boolean', group: 'extras' }),
    {
      ...seo,
      group: 'seo',
      fields: [...(seo as { fields: ReturnType<typeof defineField>[] }).fields, defineField({ name: 'keywords', title: 'Keywords (comma separated)', type: 'string' })],
    },
  ],
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'publishedAt', media: 'heroImage', hidden: 'hidden' }, prepare: ({ hidden, subtitle, ...v }) => ({ ...v, subtitle: hidden ? `Hidden · ${subtitle || ''}` : subtitle }) },
})

const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', type: 'text', rows: 4, description: RICH_HELP, validation: (r) => r.required() }),
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'business', type: 'string' }),
    defineField({ name: 'segment', title: 'Type of client (e.g. Villa owner)', type: 'string' }),
    imageField('image', 'Photo shown beside the quote'),
    order,
  ],
  preview: { select: { title: 'name', subtitle: 'business', media: 'image' } },
})

const clientLogo = defineType({
  name: 'clientLogo',
  title: 'Client logo',
  type: 'document',
  fields: [defineField({ name: 'name', type: 'string', validation: (r) => r.required() }), imageField('logo', 'Logo (PNG or SVG with a transparent background)'), defineField({ name: 'url', title: 'Website (optional)', type: 'url' }), order],
  preview: { select: { title: 'name', media: 'logo' } },
})

const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  fields: [defineField({ name: 'name', type: 'string', validation: (r) => r.required() }), defineField({ name: 'role', type: 'string' }), imageField('photo', 'Photo'), order],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
})

const managedProperty = defineType({
  name: 'managedProperty',
  title: 'Managed property',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'type', title: 'Type (e.g. Villa)', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'sleeps', title: 'Sleeps (e.g. Sleeps 6)', type: 'string' }),
    imageField('image', 'Photo'),
    defineField({ name: 'url', title: 'Booking link (optional)', type: 'url' }),
    order,
  ],
  preview: { select: { title: 'name', subtitle: 'location', media: 'image' } },
})

const experienceEvent = defineType({
  name: 'experienceEvent',
  title: 'Upcoming experience',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'type', title: 'Type (e.g. Retreat, Workshop)', type: 'string' }),
    defineField({ name: 'venue', type: 'string' }),
    defineField({ name: 'city', type: 'string' }),
    imageField('image', 'Photo'),
    defineField({ name: 'url', title: 'Booking or enquiry link (optional)', type: 'url' }),
  ],
  preview: { select: { title: 'title', subtitle: 'date', media: 'image' } },
})

const legalPage = defineType({
  name: 'legalPage',
  title: 'Legal page',
  type: 'document',
  fields: [
    defineField({ name: 'hidden', title: 'Hide this page', description: 'Turn on and publish to take this page off the website (menus, links and Google). Turn off to bring it back.', type: 'boolean', initialValue: false }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    slug(),
    defineField({ name: 'updatedAt', title: 'Last updated', type: 'date' }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }] }),
  ],
})


export const schemaTypes = [...singletons, service, project, article, author, testimonial, clientLogo, teamMember, managedProperty, experienceEvent, legalPage]
