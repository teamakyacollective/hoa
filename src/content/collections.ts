/**
 * Default collections. Services come from the locked service pages.
 * Everything factual (clients, team, testimonials, projects, numbers) is a clearly marked placeholder:
 * it only shows while NEXT_PUBLIC_SHOW_PLACEHOLDERS is not "false", and real Sanity content always replaces it.
 */
import { photo, type Img } from '@/lib/img'
import raw from './services.json'
import type { Article, ClientLogo, ExperienceEvent, ManagedProperty, Project, Service, TeamMember, Testimonial, Tint } from './types'
import { block, bullets, figure, h2, h3, numbered, pair, para, quote, checklist } from './pt'

export const services: Service[] = raw.map((s) => ({
  slug: s.slug,
  number: s.number,
  title: s.title,
  shortTitle: s.shortTitle,
  cardBlurb: s.cardBlurb,
  homeBlurb: s.homeBlurb,
  cardImage: photo(s.cardImage),
  icon: s.icon,
  tint: s.tint as Tint,
  isCore: s.isCore,
  heroTitle: s.heroTitle,
  heroLede: s.heroLede,
  heroCta: s.heroCta,
  heroImage: photo(s.heroImage, s.heroAlt),
  create: { ...s.create, items: s.create.items.map((i) => ({ ...i, image: photo(i.image) })) },
  outcomes: s.outcomes,
  included: s.included,
  steps: s.steps,
  work: { ...s.work, placeholders: s.work.placeholders.map((p) => ({ tag: p.tag, image: photo(p.image) })) },
  audience: s.audience,
  related: s.related,
  seo: { title: '', description: '' },
}))

export const propertyService = {
  slug: 'property',
  number: '+',
  title: 'Property Operations & Management',
  shortTitle: 'Property Management',
  cardImage: photo('reading'),
  href: '/property-management',
}

/* ---------------- placeholders ---------------- */

const L = (n: number) => String(n).padStart(2, '0')

/** Client logos shown until logos are added in the Studio (Client logos). */
export const clientLogos: ClientLogo[] = [
  { name: "Royal Challengers Bar & Cafe", logo: { src: '/clients/royal-challengers-bar-cafe.png', alt: "Royal Challengers Bar & Cafe logo", width: 640, height: 321 }, url: '' },
  { name: "DNA Networks", logo: { src: '/clients/dna-networks.png', alt: "DNA Networks logo", width: 640, height: 640 }, url: '' },
  { name: "Bramble Kitchen & Bar", logo: { src: '/clients/bramble.png', alt: "Bramble Kitchen & Bar logo", width: 640, height: 251 }, url: '' },
  { name: "Escape Room Bengaluru", logo: { src: '/clients/escape-room-bengaluru.png', alt: "Escape Room Bengaluru logo", width: 640, height: 317 }, url: '' },
  { name: "Bohemians", logo: { src: '/clients/bohemians.png', alt: "Bohemians logo", width: 640, height: 129 }, url: '' },
  { name: "Unboxing BLR", logo: { src: '/clients/unboxing-blr.png', alt: "Unboxing BLR logo", width: 640, height: 129 }, url: '' },
  { name: "Nomad House Pondicherry", logo: { src: '/clients/nomad-house.png', alt: "Nomad House Pondicherry logo", width: 640, height: 629 }, url: '' },
  { name: "Desi Fresh", logo: { src: '/clients/desi-fresh.png', alt: "Desi Fresh logo", width: 640, height: 615 }, url: '' },
  { name: "Somanavana", logo: { src: '/clients/somanavana.png', alt: "Somanavana logo", width: 640, height: 547 }, url: '' },
  { name: "Namma Ashram", logo: { src: '/clients/namma-ashram.png', alt: "Namma Ashram logo", width: 640, height: 213 }, url: '' },
]

export const placeholderLogos = (count: number): ClientLogo[] =>
  Array.from({ length: count }, (_, i) => ({ name: `Logo ${L(i + 1)}`, logo: null, url: '', placeholder: true }))

export const placeholderTestimonials: Testimonial[] = [
  { quote: '[A real testimonial from a hospitality client, *in their own words.* Two or three sentences work best.]', name: '[Name]', role: '[Role]', business: '[Business]', segment: 'Hotel or restaurant founder', image: photo('garden-dance'), placeholder: true },
  { quote: '[A real testimonial from a property owner, *in their own words.* Two or three sentences work best.]', name: '[Name]', role: '[Role]', business: '[Business]', segment: 'Villa or homestay owner', image: photo('lawn'), placeholder: true },
  { quote: '[A real testimonial from a brand partner, *in their own words.* Two or three sentences work best.]', name: '[Name]', role: '[Role]', business: '[Business]', segment: 'Brand or experience partner', image: photo('party-games'), placeholder: true },
]

export const placeholderTeam: TeamMember[] = [
  { name: '[Name]', role: 'Founder', photo: null, placeholder: true },
  { name: '[Name]', role: '[Role]', photo: null, placeholder: true },
  { name: '[Name]', role: '[Role]', photo: null, placeholder: true },
  { name: '[Name]', role: '[Role]', photo: null, placeholder: true },
]

export const placeholderProperties: ManagedProperty[] = [
  { name: '[Property name]', type: 'Villa', location: '[Location]', sleeps: '[Sleeps]', image: photo('grove'), url: '', placeholder: true },
  { name: '[Property name]', type: 'Homestay', location: '[Location]', sleeps: '[Sleeps]', image: photo('sunset-picnic'), url: '', placeholder: true },
  { name: '[Property name]', type: 'B&B', location: '[Location]', sleeps: '[Sleeps]', image: photo('path'), url: '', placeholder: true },
]

export const placeholderEvents: ExperienceEvent[] = [
  { title: '[Experience name]', date: '', type: 'Retreat', venue: '[Venue]', city: '[City]', image: photo('lawn'), url: '', placeholder: true },
  { title: '[Experience name]', date: '', type: 'Food & table', venue: '[Venue]', city: '[City]', image: photo('sunset-picnic'), url: '', placeholder: true },
  { title: '[Experience name]', date: '', type: 'Workshop', venue: '[Venue]', city: '[City]', image: photo('workshop'), url: '', placeholder: true },
  { title: '[Experience name]', date: '', type: 'Gathering', venue: '[Venue]', city: '[City]', image: photo('garden-dance'), url: '', placeholder: true },
]

export const placeholderGallery: Img[] = ['garden-dance', 'party-games', 'sunset-picnic', 'workshop', 'farm-walk', 'lawn', 'reading', 'path'].map((p) =>
  photo(p, '[Describe the photo]'),
)

export const placeholderStats = [
  { value: '[12+]', label: 'Years in hospitality' },
  { value: '[150+]', label: 'Projects delivered' },
  { value: '[40+]', label: 'Properties managed' },
  { value: '[8]', label: 'Cities' },
]

const emptyProject: Omit<Project, 'slug' | 'category' | 'tag' | 'cardImage'> = {
  title: '[Project name]',
  cardTitle: '[Project name]',
  client: '[Client]',
  location: '[City]',
  year: '[Year]',
  duration: '',
  engagement: '',
  excerpt: '',
  heroImage: photo('grove'),
  featured: false,
  isSample: true,
  placeholder: true,
  publishedAt: '2026-01-01',
  services: [],
  highlights: [],
  overview: { lede: '', text: '', facts: [] },
  challenge: { heading: '', points: [], goals: [] },
  approach: [],
  phases: [],
  details: { eyebrow: '', heading: '', items: [] },
  execution: { stats: [], gallery: [] },
  results: { stats: [], beforeAfter: [] },
  quote: null,
  learnings: [],
  credits: { team: [], partners: [] },
  seo: { title: '', description: '' },
}

const TAGS: Record<string, string> = { consulting: 'Consulting', experiences: 'Experiences & events', property: 'Property management' }

/** Nine placeholder cards, in the order of the Work page design. */
export const placeholderProjects: Project[] = (
  [
    ['experiences', 'garden-dance'],
    ['consulting', 'workshop'],
    ['property', 'grove'],
    ['experiences', 'party-games'],
    ['consulting', 'illustrated'],
    ['property', 'reading'],
    ['consulting', 'farm-walk'],
    ['experiences', 'sunset-picnic'],
    ['property', 'path'],
  ] as const
).map(([category, img], i) => ({
  ...emptyProject,
  slug: `placeholder-${i + 1}`,
  category,
  tag: TAGS[category],
  cardImage: photo(img),
}))

/* ---------------- sample case study (from the locked case study design) ---------------- */

export const sampleProject: Project = {
  slug: 'monsoon-retreat-series',
  title: 'A monsoon retreat series that *filled the quiet season.*',
  cardTitle: 'Monsoon retreat series',
  category: 'experiences',
  tag: 'Experiences & events',
  client: 'Hillside homestay (sample)',
  location: '[Hill town, State]',
  year: '[Year]',
  duration: '16 weeks',
  engagement: 'End to end',
  excerpt:
    "How House of Aikyaa designed and ran a monsoon retreat series that filled a boutique homestay's quiet season: approach, process, results and learnings.",
  cardImage: photo('garden-dance', 'Guests dancing on a lawn during a monsoon retreat weekend'),
  heroImage: photo('garden-dance', 'Guests dancing on a lawn during a monsoon retreat weekend'),
  featured: true,
  isSample: true,
  publishedAt: '2026-01-01',
  services: ['concept-development', 'guest-experience-design', 'branding-social-media', 'experiential-marketing-events', 'revenue-optimisation'],
  highlights: [
    { value: '[Result]', label: 'e.g. guests' },
    { value: '[Result]', label: 'e.g. bookings' },
    { value: '[Result]', label: 'e.g. reach' },
  ],
  overview: {
    lede: 'An eight-room homestay in the hills was full every summer and almost empty every monsoon.',
    text: 'The owners asked us to help them turn the rainy months from a cost into a reason to visit. Over sixteen weeks we designed, launched and ran a series of three-day retreats built around rain, local food and slow time, working with five local partners.',
    facts: [
      { label: 'Property', value: 'Boutique homestay, 8 rooms' },
      { label: 'Guests', value: 'Couples and small groups from nearby cities' },
      { label: 'Season', value: 'June to September' },
      { label: 'Partners', value: 'Chef, potter, nature guide, two musicians' },
      { label: 'Our team', value: '4 people' },
    ],
  },
  challenge: {
    heading: 'Empty rooms, *four months a year.*',
    points: ['Bookings fell sharply once the rains began', 'Listings sold rooms, not reasons to come', 'Discounts filled a few nights but hurt the brand'],
    goals: [
      { title: 'Fill the quiet season', text: 'Without cutting prices.' },
      { title: 'Give guests a reason', text: 'Something only this place could offer.' },
      { title: 'Build loyalty', text: 'Guests who return, and bring friends.' },
    ],
  },
  approach: [
    { title: 'Lead with the season', text: 'Make the rain the attraction, not the problem.', icon: 'sprout' },
    { title: 'Let guests take part', text: 'Cook, make, walk and play, not just stay.', icon: 'team' },
    { title: 'Partner locally', text: 'People from the valley lead every session.', icon: 'pin' },
  ],
  phases: [
    { title: 'Listen & research', timing: 'Weeks 1–3', image: photo('farm-walk', 'Phase 01: Listen and research'), points: ['Two days on site with the owners and team', 'Guest reviews and booking data from three seasons', 'A look at what nearby stays offered in the monsoon'] },
    { title: 'Concept & plan', timing: 'Weeks 4–6', image: photo('illustrated', 'Phase 02: Concept and plan'), points: ['"Monsoon Weekends": a three-day retreat around rain, food and slow time', 'Programme, pricing and a simple partner model', 'A budget and a launch calendar'] },
    { title: 'Build & launch', timing: 'Weeks 7–10', image: photo('workshop', 'Phase 03: Build and launch'), points: ['Local partners signed: a chef, a potter, a guide, two musicians', 'New photos, listing copy and a short launch campaign', 'Team trained on the welcome and the programme'] },
    { title: 'Run & refine', timing: 'Weeks 11–16', image: photo('party-games', 'Phase 04: Run and refine'), points: ['Six retreat weekends hosted', 'Feedback after every weekend', 'Small changes each time: timing, menu, group size'] },
  ],
  details: {
    eyebrow: 'Inside the retreat',
    heading: 'Three days, *by design.*',
    items: [
      { label: 'Day 1', title: 'The welcome', text: 'Hot ginger tea under the verandah, a handwritten note and a slow walk to the rooms.', image: photo('path', 'A forest path leading to the homestay') },
      { label: 'Day 2', title: 'The making', text: 'A morning trail, a pottery session and a long lunch cooked with the chef.', image: photo('workshop', 'Guests shaping clay with a local potter') },
      { label: 'Day 3', title: 'The table', text: 'A closing dinner with live music, then breakfast and a small gift to take home.', image: photo('sunset-picnic', 'A sunset dinner outdoors') },
    ],
  },
  execution: {
    stats: [
      { value: '6', label: 'Retreat weekends' },
      { value: '5', label: 'Local partners' },
      { value: '16', label: 'Guests per weekend' },
      { value: '12', label: 'Sessions each weekend' },
    ],
    gallery: [
      photo('garden-dance', 'Guests dancing on the lawn on the final evening'),
      photo('sunset-picnic', 'A sunset picnic under the old tree'),
      photo('workshop', 'A pottery session with a local maker'),
      photo('party-games', 'Evening games under string lights'),
      photo('reading', 'A guest reading in the garden between sessions'),
      photo('grove', 'The forest trail used for the morning walk'),
    ],
  },
  results: {
    stats: [
      { value: '+38%', label: 'Quiet-season occupancy' },
      { value: '6/6', label: 'Weekends sold out' },
      { value: '4.8', label: 'Average guest rating' },
      { value: '22%', label: 'Guests who returned' },
    ],
    beforeAfter: [
      { label: 'Quiet-season occupancy', before: '[Sample] 31%', after: '[Sample] 69%' },
      { label: 'Reviews that mention an experience', before: 'Rare', after: 'Most weekends' },
      { label: 'Direct bookings', before: '[Sample] 12%', after: '[Sample] 34%' },
      { label: 'Average stay', before: '1.6 nights', after: '3 nights' },
    ],
  },
  quote: {
    text: 'The monsoon used to be the season we dreaded. Now guests ask for it by name.',
    name: '[Name]',
    role: 'Owner, [Property] · sample quote',
    image: photo('lawn', 'A guest relaxing on the lawn'),
  },
  learnings: [
    { title: 'Small groups work best', text: 'Sixteen guests felt like a gathering. More felt like an event.' },
    { title: 'Partners are the story', text: 'Guests talked about the potter and the chef more than the rooms.' },
    { title: 'Follow-up matters', text: 'A photo and a note a week later drove most return bookings.' },
  ],
  credits: {
    team: [
      { role: 'Project lead', name: '[Name]' },
      { role: 'Experience design', name: '[Name]' },
      { role: 'Brand & content', name: '[Name]' },
      { role: 'On-ground team', name: '[Name]' },
    ],
    partners: [
      { role: 'Chef', name: '[Name]' },
      { role: 'Potter', name: '[Name]' },
      { role: 'Nature guide', name: '[Name]' },
      { role: 'Musicians', name: '[Names]' },
    ],
  },
  seo: {
    title: 'A monsoon retreat series that filled the quiet season',
    description:
      "How House of Aikyaa designed and ran a monsoon retreat series that filled a boutique homestay's quiet season: approach, process, results and learnings.",
  },
}

/* ---------------- sample article (from the locked article design) ---------------- */

export const sampleArticle: Article = {
  slug: 'brand-experience-guests-into-regulars',
  title: 'How a brand experience turns *guests into regulars.*',
  category: 'experiences',
  excerpt: 'Why the moments people remember matter more than the ones they photograph.',
  heroImage: photo('garden-dance', 'Guests dancing on a lawn at an outdoor brand event'),
  publishedAt: '2026-01-01',
  updatedAt: '2026-01-01',
  author: null,
  isSample: true,
  readingTime: 7,
  tags: ['Experiences', 'Guest loyalty', 'Hospitality marketing'],
  related: [],
  cta: { eyebrow: 'Need a hand?', text: 'We design and run experiences for hospitality brands.', label: 'Explore the service', href: '/what-we-do/experiential-marketing-events' },
  seo: {
    title: 'How a brand experience turns guests into regulars',
    description:
      'Learn how hotels, homestays and cafés can design brand experiences that guests remember, talk about and come back for, with a simple checklist.',
    keywords: 'brand experience, guest loyalty, hospitality marketing, experiential marketing',
  },
  faq: [
    { question: 'Do small properties need a brand experience?', answer: 'Yes, often more than large ones. A small homestay can offer something personal that a large hotel cannot, and guests notice.' },
    { question: 'How much does a brand experience cost?', answer: 'It depends on the idea. Many of the most memorable moments cost little. They rely on care, timing and local knowledge rather than budget.' },
    { question: 'How often should we change the experience?', answer: 'Keep the core moment consistent so it becomes part of your identity, and refresh the smaller details with the seasons.' },
    { question: 'Can we partner with other brands?', answer: 'Yes. Collaborations with local makers, chefs or artists add depth to the experience and introduce you to new audiences.' },
  ],
  body: [
    block('Guests rarely come back for the thread count. They come back for a feeling, and a feeling can be designed.', 'lede'),
    para('Walk into most hotels, homestays or cafés and you will find the same promises: comfortable rooms, good food, friendly staff. They matter, but they are expected. What brings someone back, and makes them tell a friend, is usually less tangible. A moment that felt personal. An evening that surprised them. A place that seemed to understand who they were.'),
    para('That is what a brand experience does. Done well, it turns a one-time booking into a relationship. Here is how to build one, step by step.'),
    h2('Why experiences beat amenities'),
    para('Amenities are easy to copy. A rain shower, a coffee machine or a pool can be matched by the property next door within a season. An experience is much harder to copy, because it grows out of your place, your people and your story.'),
    para('Experiences also travel further. Guests photograph them, mention them in reviews and describe them to friends. When most trips start with a search and a scroll, that word of mouth is often the difference between being found and being forgotten.'),
    para('A well-designed experience helps you:'),
    ...bullets(['Stand apart from similar properties nearby', 'Earn reviews that mention something specific', 'Give past guests a reason to return', 'Build partnerships with local makers and brands']),
    h2('Start with one memorable moment'),
    para('Most properties try to improve everything a little. The ones people return to usually do one thing unforgettably well.'),
    h3('Find the moment that fits your place'),
    para('Look at what you already have. A garden that glows at sunset could host a quiet evening ritual. A kitchen with a local speciality could run a short cooking session. A farm nearby could become a slow morning walk. The best moments feel as if they could only happen here.'),
    h3('Give it real attention'),
    para('Once you have chosen, commit. Decide who leads it, what guests should feel at the start, middle and end, and which small detail they will carry home: a handwritten card, a song, a shared table. Rehearse it like a service, because it is one.'),
    quote('People forget the room. They remember how the evening felt.'),
    figure(photo('party-games', 'Guests playing a lawn game under string lights at an evening event'), 'An evening game turns strangers into a group.'),
    h2('Design for participation'),
    para('The difference between a brand experience and an advertisement is simple. One invites people in. The other talks at them.'),
    para('Guests remember what they did far more than what they saw. A tasting where they blend their own tea. A workshop where they make something to take home. A dinner where strangers end up at one long table. Each of these gives people a role, and a role creates a memory.'),
    h3('Keep the brand in the background'),
    para('Logos, banners and sales pitches come last. If the experience is good, guests will connect it to you without being told. If it is not, no amount of branding will help. Your [brand and social media](/what-we-do/branding-social-media) should tell the story afterwards, not interrupt it.'),
    pair(photo('workshop', 'Guests making crafts together at an outdoor workshop table'), photo('farm-walk', 'A host leading guests on a morning walk through a farm')),
    h2('Plan the whole journey'),
    para('An experience does not start when the guest arrives, and it should not end when they leave. Think of it as a journey with several touchpoints. This is the heart of [guest experience design](/what-we-do/guest-experience-design).'),
    ...numbered([
      '**Discovery.** How the experience appears in your listing, website and social media.',
      '**Booking.** A short note that tells guests what to expect and how to prepare.',
      '**Arrival.** A welcome that sets the tone in the first hour.',
      '**The moment itself.** Led well, timed well, never rushed.',
      '**Departure.** A goodbye that feels personal, not procedural.',
      '**After the stay.** A follow-up that keeps the memory alive.',
    ]),
    para('Small gaps between these steps are where experiences usually break. A brilliant evening can be undone by a confusing check-in or a slow reply to a message, so give every step an owner.'),
    h2('Keep the connection going'),
    para('The experience does not end at check-out. A thank-you note, a photo from the evening or an invitation to the next gathering keeps the memory alive, and gives guests a reason to return.'),
    para('Some properties go further: a yearly gathering for returning guests, early access to new experiences, or collaborations with local brands that guests already love. These turn individual stays into a small community. This is where [experiential marketing and event curation](/what-we-do/experiential-marketing-events) pays off most.'),
    figure(photo('sunset-picnic', 'Guests sharing a picnic under a tree at sunset'), 'A sunset picnic for returning guests.'),
    h2('Bring in local partners'),
    para('You do not have to create every experience on your own. Some of the most memorable moments come from people who already know your area deeply: a potter down the road, a chef who forages, a musician who plays the songs of the region, a guide who knows the hidden trails.'),
    para("Partnerships like these do three things at once. They add depth that would be hard to build in-house. They give guests a genuine connection to the place they are visiting. And they introduce you to the partner's own audience, who often become your next guests."),
    h3('Choose partners who share your values'),
    para("Look for people whose work feels like a natural extension of your brand. A quiet wellness homestay and a loud party brand will rarely make sense together, however large the partner's following. Agree early on who does what, how guests are looked after and how you will share the results, so the collaboration stays easy for both sides."),
    h3('Start small, then grow'),
    para("Begin with a single evening or weekend. Watch how guests respond, listen to the partner's feedback, and refine. A collaboration that works once can become a regular feature, then a seasonal event that guests plan their trips around."),
    h2('Measure what matters'),
    para('You do not need complicated dashboards to know whether an experience is working. Watch a few simple signals over a season:'),
    ...bullets(['How often reviews mention the experience by name', 'Repeat bookings and referrals from past guests', 'Questions about it before guests book', 'Photos guests share and tag', 'Income from add-ons connected to it']),
    para('If the signals stay flat, change one thing at a time: the timing, the host, the setting or how you describe it. Small, steady changes are easier to learn from than a complete redesign. For pricing and packaging ideas, see [revenue optimisation](/what-we-do/revenue-optimisation).'),
    h2('A simple checklist'),
    checklist('Before you launch', [
      'Choose one moment that only your place can offer.',
      'Give guests something to do, not just something to see.',
      'Map every step, from discovery to after the stay.',
      'Name one person responsible for each step.',
      'Follow up within a week of check-out.',
      'Review the signals each season and adjust one thing.',
    ]),
  ],
}

/** Sample article titles from the Journal design (no article behind them yet). */
export const placeholderArticles: Article[] = (
  [
    ['property', 'reading', 'What makes a homestay worth coming back to'],
    ['business', 'sunset-picnic', 'Five checks before you open a café or restaurant'],
    ['guest-experience', 'path', "Designing the first hour of a guest's stay"],
    ['experiences', 'party-games', 'Planning an event guests talk about afterwards'],
    ['property', 'grove', 'Pricing a holiday home through the seasons'],
    ['business', 'illustrated', 'Menus that sell: small changes, better margins'],
    ['guest-experience', 'lawn', 'Small touches that turn into five-star reviews'],
    ['experiences', 'workshop', 'Brand collaborations that make sense for hotels'],
    ['business', 'farm-walk', 'Hiring your first hospitality team'],
  ] as const
).map(([category, img, title], i) => ({
  ...sampleArticle,
  slug: `placeholder-${i + 1}`,
  title,
  category,
  excerpt: '',
  heroImage: photo(img),
  body: [],
  faq: [],
  placeholder: true,
  publishedAt: '',
  readingTime: 0,
}))

export const articleCategories: { value: Article['category']; label: string }[] = [
  { value: 'experiences', label: 'Experiences' },
  { value: 'guest-experience', label: 'Guest experience' },
  { value: 'property', label: 'Property' },
  { value: 'business', label: 'Business' },
]

export const projectCategories: { value: Project['category']; label: string }[] = [
  { value: 'consulting', label: 'Consulting' },
  { value: 'experiences', label: 'Experiences & events' },
  { value: 'property', label: 'Property management' },
]

export type { Service, Project, Article, Testimonial, ClientLogo, TeamMember, ManagedProperty, ExperienceEvent }
