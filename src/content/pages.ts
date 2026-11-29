/**
 * Default page copy, taken word for word from the locked designs.
 * Everything here can be overridden in Sanity: a field left empty in Sanity falls back to the value here.
 *
 * Headline markup (used in any `heading`/`title` field):
 *   *words*  -> italic serif accent (terracotta)
 *   ~words~  -> faded grey words
 *   new line -> line break
 */
import { photo } from '@/lib/img'

export const settings = {
  /** Pages switched off while the site launches gradually. A hidden page disappears from menus, footer, links and Google until switched back. */
  hidePages: {
    about: false,
    whatWeDo: false,
    property: false,
    experiences: false,
    work: false,
    journal: false,
    contact: false,
  },
  siteName: 'House of Aikyaa',
  seoTitle: 'House of Aikyaa · Hospitality, experiences and property management',
  seoDescription:
    'House of Aikyaa is a hospitality and experiential business consultancy: nine consulting services, experiential marketing and events, and property operations and management for boutique stays, villas and homestays.',
  ogImage: photo('garden-dance', 'Guests dancing on a lawn at an outdoor event'),
  logo: null as null | ReturnType<typeof photo>,
  footerBlurb: 'Hospitality. Experiences. Business. Building, growing and managing hospitality businesses.',
  // Contact details: leave empty until real ones exist. Placeholders show while NEXT_PUBLIC_SHOW_PLACEHOLDERS is true.
  email: '',
  phone: '',
  whatsapp: '',
  instagramUrl: '',
  instagramHandle: '',
  linkedinUrl: '',
  city: '',
  region: '',
  responseTime: '',
  serviceArea: '',
  feeApproach: '',
  propertyFeeModel: '',
  meetingApproach: '',
  newsletterFrequency: '',
  cta: {
    eyebrow: "Let's build something together",
    heading: "Tell us where you are. *We'll take it from there.*",
    image: photo('grove', ''),
    routes: [
      { label: 'I have an idea or a business', route: 'idea' },
      { label: "I'm planning an experience", route: 'exp' },
      { label: 'I have a property', route: 'prop' },
    ],
  },
  menu: {
    megaEyebrow: 'Hospitality & Experiential Consulting',
    propertyTitle: 'Property Operations & Management',
    propertyText: 'Villas, homestays, B&Bs and second homes, run for you.',
    propertyImage: photo('reading', ''),
  },
}

export const home = {
  seo: { title: '', description: '' },
  hero: {
    line1: 'Hospitality,',
    line2: 'brought together.',
    sub: 'Consulting, experiences and property management.',
    ctaLabel: 'Explore what we do',
    slides: [
      { label: 'Food & dining', image: photo('workshop', 'Guests at a workshop') },
      { label: 'Properties', image: photo('lawn', 'A guest relaxing on the lawn of a property') },
      { label: 'Experiences', image: photo('sunset-picnic', 'Guests at a sunset picnic') },
      { label: 'Events', image: photo('party-games', 'Guests playing games at a garden party') },
    ],
  },
  logos: { heading: 'Trusted by brands, properties and partners' },
  marquee: {
    items: [
      { label: 'Concept & Feasibility', image: photo('workshop') },
      { label: 'Legal & Compliance', image: photo('path') },
      { label: 'Space & Design', image: photo('grove') },
      { label: 'HR & Staffing', image: photo('party-games') },
      { label: 'Menu Engineering', image: photo('sunset-picnic') },
      { label: 'Guest Experience', image: photo('reading') },
      { label: 'Revenue', image: photo('farm-walk') },
      { label: 'Branding & Social', image: photo('illustrated') },
      { label: 'Experiential Marketing', image: photo('garden-dance') },
      { label: 'Property Management', image: photo('lawn') },
    ],
  },
  statement: {
    eyebrow: 'Who we are',
    lead: 'We bring',
    words: [
      { text: 'ideas,', image: photo('workshop') },
      { text: 'spaces,', image: photo('grove') },
      { text: 'people and', image: photo('party-games') },
      { text: 'brands', image: photo('garden-dance') },
    ],
    end: 'together.',
    term: 'Aikyaa',
    definition: 'Sanskrit for unity. One partner, from first idea to everyday operations.',
  },
  ways: {
    eyebrow: 'Two ways we help',
    heading: 'Building a business, ~or running a~ *property?*',
    cards: [
      {
        tag: '01 · Consulting',
        title: 'Hospitality & Experiential Consulting',
        text: 'Strategy and hands-on execution, from first concept to full launch.',
        chips: ['Founders', 'Hotels & resorts', 'Restaurants', 'Travel brands'],
        image: photo('workshop', 'Guests at a workshop'),
        href: '/what-we-do',
      },
      {
        tag: '02 · Property',
        title: 'Property Operations & Management',
        text: 'Your property, run day to day, from listings and guests to reviews.',
        chips: ['Villas', 'Homestays', 'B&Bs', 'Second homes'],
        image: photo('reading', 'A guest reading on a lawn'),
        href: '/property-management',
      },
    ],
  },
  services: {
    eyebrow: 'What we do',
    heading: '~Nine services.~ One *partner.*',
    intro: 'Take one, or bring us in for all of them.',
    coreLabel: '✦ Our core specialism',
    coreHeading: 'Experiential Marketing & *Event Curation*',
    coreText: 'Events, brand collaborations and campaigns people remember.',
    coreImage: photo('party-games', 'Guests playing games at a garden party'),
    photo1: { image: photo('farm-walk', 'Guests on a farm walk'), chip: 'Guest journeys', symbol: '◎' },
    photo2: { image: photo('illustrated', 'An illustrated brand campaign in a garden'), chip: 'Brand campaigns', symbol: '✦' },
    whoHeading: 'Who we *work with*',
    who: [
      'Hospitality founders',
      'Hotels & resorts',
      'Homestays',
      'Restaurants & cafes',
      'Travel companies & DMCs',
      'Experience-led brands',
      'Event venues',
    ],
  },
  experiences: {
    eyebrow: 'Our specialism',
    heading: 'Experiences people *remember* a brand by.',
    text: 'We conceive and run experiences that turn attention into loyalty.',
    list: [
      { title: 'Events & launches', text: 'Openings, gatherings', image: photo('sunset-picnic') },
      { title: 'Brand collaborations', text: 'Brands and spaces', image: photo('illustrated') },
      { title: 'Campaigns', text: 'People take part', image: photo('garden-dance') },
    ],
    ctaLabel: 'Plan an experience',
    image1: photo('sunset-picnic', 'Guests at a sunset picnic'),
    image2: photo('garden-dance', 'Guests dancing on a lawn'),
    chip1: 'Events & launches',
    chip2: 'Collaborations',
  },
  property: {
    eyebrow: 'Property Operations & Management',
    heading: 'Your property, *run properly.*',
    text: 'For owners who want their space to earn, without running it day to day.',
    typesHeading: 'Properties we manage',
    types: [
      { label: 'Boutique stays & homestays', icon: 'home' },
      { label: 'Villas & holiday homes', icon: 'villa' },
      { label: 'Bed & breakfasts', icon: 'bed' },
      { label: 'Independent properties', icon: 'building' },
      { label: 'Second homes & unused spaces', icon: 'homePlus' },
    ],
    ctaLabel: 'Request a property assessment',
    image: photo('lawn', 'A guest reading on the lawn of a property'),
    miniImage: photo('path'),
    statusTitle: 'Today at your property',
    status: [
      { symbol: '✓', label: 'Listing updated' },
      { symbol: '✓', label: 'Guest checked in' },
      { symbol: '✓', label: 'Housekeeping done' },
      { symbol: '★', label: 'Review replied' },
    ],
  },
  cycle: {
    eyebrow: 'What we handle',
    heading: 'The whole stay, *handled.*',
    intro: 'Ten things owners hand over to us, from the first visit to the last review.',
    stages: [
      { title: 'Getting ready', tint: 'peach', image: photo('path'), items: ['Onboarding & assessment', 'Listing & positioning', 'Pricing & revenue'] },
      { title: 'Filling the calendar', tint: 'butter', image: photo('reading'), items: ['Bookings & reservations', 'Guest communication'] },
      { title: 'During the stay', tint: 'sage', image: photo('sunset-picnic'), items: ['Check-in & check-out', 'Housekeeping & maintenance', 'Guest experience planning'] },
      { title: 'Behind the scenes', tint: 'mist', image: photo('grove'), items: ['Vendor & staff coordination', 'Reviews & improvement'] },
    ],
  },
  work: { eyebrow: 'Our work', heading: "Moments we've *brought together.*", ctaLabel: 'See all work' },
  how: {
    eyebrow: 'How we work',
    heading: '~As involved as~ *you need us.*',
    steps: [
      { title: 'Consultation', text: 'Find the gaps, agree the direction.', note: '' },
      { title: 'Project-based', text: 'One defined piece: a concept, a brand, an event.', note: '' },
      { title: 'End-to-end support', text: 'With you through setting up and growing.', note: '' },
      { title: 'Ongoing management', text: 'Day-to-day operations, under a set arrangement.', note: 'For property owners' },
    ],
    scaleStart: 'Lighter touch',
    scaleEnd: 'Fully hands-on',
  },
  voice: { eyebrow: 'Kind words', stamp: 'In their own words · In their own words · ' },
  journal: { eyebrow: 'Journal', heading: 'Notes from *the field.*', ctaLabel: 'All articles' },
}

export const about = {
  seo: {
    title: 'About us',
    description:
      'House of Aikyaa is a hospitality and experiential business consultancy, from first concept to everyday operations. Meet the team and how we work.',
  },
  hero: {
    crumb: 'About us',
    title: 'One house,\n*many pieces.*',
    lede: 'A hospitality and experiential business consultancy, from first concept to everyday operations.',
    image: photo('grove', 'A grove of old trees with a path through it'),
  },
  /** Real numbers only. Leave empty until you have them. */
  stats: [] as { value: string; label: string }[],
  who: {
    eyebrow: 'Who we are',
    heading: 'Strategy and execution, *under one roof.*',
    points: ['Consulting and operations together', 'Experiential marketing at the core', 'End to end, or just one piece'],
    image: photo('workshop'),
  },
  story: {
    eyebrow: 'Our story',
    heading: 'Why we *started.*',
    lede: 'Hospitality owners usually hire one firm to plan, another to build and a third to run. The pieces rarely fit, and guests feel it.',
    text: 'House of Aikyaa was started to bring those pieces under one roof. Concept, setup, guest experiences and day-to-day operations sit with one team, so what we plan is what gets built, and what gets built is run the way it was meant to be.',
    image: photo('sunset-picnic'),
  },
  why: {
    eyebrow: 'Why choose us',
    heading: 'Why owners *choose us.*',
    items: [
      { title: 'One partner, start to finish', text: 'Strategy, setup and operations without hand-offs.', tint: 'peach' },
      { title: 'Operators, not only advisors', text: 'We run properties, so our advice is tested daily.', tint: 'sage' },
      { title: 'Experiences at the core', text: 'Events and experiential marketing are our specialism.', tint: 'butter' },
      { title: 'Built around your stage', text: 'Bring us in for one piece or the whole journey.', tint: 'mist' },
    ],
  },
  team: { eyebrow: 'Our team', heading: 'The people *behind it.*' },
  expertise: {
    eyebrow: 'Expertise',
    heading: 'What we *know best.*',
    items: [
      { title: 'Plan', text: 'Concept · Legal · Space', image: photo('path'), href: '/what-we-do' },
      { title: 'Build', text: 'Team · Menus', image: photo('workshop'), href: '/what-we-do' },
      { title: 'Grow', text: 'Guests · Revenue · Brand', image: photo('reading'), href: '/what-we-do' },
      { title: 'Experiences', text: 'Events · Campaigns', image: photo('party-games'), href: '/experiences' },
      { title: 'Operate', text: 'Property management', image: photo('lawn'), href: '/property-management' },
    ],
  },
  method: {
    eyebrow: 'Our method',
    heading: 'Four steps, *every project.*',
    steps: [
      { title: 'Understand', image: photo('farm-walk') },
      { title: 'Plan', image: photo('illustrated') },
      { title: 'Build', image: photo('workshop') },
      { title: 'Grow & run', image: photo('sunset-picnic') },
    ],
  },
  clients: { eyebrow: 'Clients & partners', heading: 'Trusted by *brands and owners.*' },
  testimonials: { eyebrow: 'What clients say', heading: 'In their *own words.*' },
}

export const whatWeDo = {
  seo: {
    title: 'What we do',
    description:
      'Nine hospitality consulting services, from concept and feasibility to experiential marketing and events, plus full property operations and management.',
  },
  hero: {
    crumb: 'What we do',
    title: 'Built for\n*hospitality.*',
    lede: 'Nine consulting services and full property management, for founders, brands and owners.',
    image: photo('sunset-picnic', 'Guests gathered for a picnic under a tree at sunset'),
    doorA: 'Consulting',
    doorANote: '9 services',
    doorB: 'Property management',
  },
  services: { eyebrow: 'A · Consulting', heading: 'Nine services, *one house.*', note: 'Take one, or bring us in for all of them.' },
  core: {
    eyebrow: 'Our core specialism',
    heading: 'Experiences people *remember.*',
    chips: ['Experiences', 'Events', 'Brand collaborations', 'Campaigns'],
    text: 'Stronger recall, deeper engagement and new business for your brand.',
    ctaLabel: 'See Experiences',
    image: photo('garden-dance', 'Guests dancing on a lawn at an outdoor event'),
  },
  picker: {
    eyebrow: 'Who we work with',
    heading: 'Where are you *starting from?*',
    beginLabel: "We'd usually begin with",
    moreLabel: 'Not sure? Talk to us',
    tabs: [
      { tab: 'New business', icon: 'sprout', title: 'Starting a new business', text: 'Shape the idea and get the foundations right.', image: photo('path'), services: ['concept-development', 'legal-compliance', 'space-design-planning'] },
      { tab: 'Growing business', icon: 'growth', title: 'Growing an existing business', text: 'Reposition, restructure and scale what works.', image: photo('farm-walk'), services: ['revenue-optimisation', 'branding-social-media', 'guest-experience-design'] },
      { tab: 'Hotels & homestays', icon: 'bed2', title: 'Hotels, resorts & homestays', text: 'Better stays, stronger revenue, a steady team.', image: photo('reading'), services: ['guest-experience-design', 'revenue-optimisation', 'hr-staffing'] },
      { tab: 'Restaurants & cafés', icon: 'utensils', title: 'Restaurants & cafés', text: 'Menus, spaces and teams that work together.', image: photo('sunset-picnic'), services: ['menu-engineering', 'space-design-planning', 'hr-staffing'] },
      { tab: 'Travel brands', icon: 'compass', title: 'Travel & experience brands', text: 'Experiences and a brand worth travelling for.', image: photo('lawn'), services: ['experiential-marketing-events', 'branding-social-media', 'guest-experience-design'] },
      { tab: 'Event venues', icon: 'tent', title: 'Event venues & experience spaces', text: 'Fill the calendar with experiences people book.', image: photo('party-games'), services: ['experiential-marketing-events', 'space-design-planning', 'revenue-optimisation'] },
      { tab: 'Property owners', icon: 'key', title: 'Property owners', text: 'Let your space earn, without the daily work.', image: photo('grove'), services: ['property', 'guest-experience-design', 'revenue-optimisation'] },
    ],
  },
  property: {
    eyebrow: 'B · Property operations',
    heading: "Own a property? *We'll run it.*",
    types: [
      { label: 'Boutique stays & homestays', icon: 'house' },
      { label: 'Villas & holiday homes', icon: 'villa2' },
      { label: 'Bed & breakfasts', icon: 'bed2' },
      { label: 'Independent properties', icon: 'door' },
      { label: 'Second homes & unused spaces', icon: 'key' },
    ],
    ctaLabel: 'Explore property management',
    image: photo('reading'),
  },
  ways: {
    eyebrow: 'Ways to work with us',
    heading: 'As much or as little *as you need.*',
    items: [
      { title: 'Consultation', text: 'We find the gaps and the right direction.', bestFor: 'Early ideas, a second opinion', tint: 'peach' },
      { title: 'Project', text: 'We own one requirement, start to finish.', bestFor: 'A brand, an event, a setup', tint: 'sage' },
      { title: 'End to end', text: 'We work beside you from setup to growth.', bestFor: 'New and growing businesses', tint: 'butter' },
      { title: 'Management', text: 'We run property operations for you, ongoing.', bestFor: 'Property owners', tint: 'mist' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Questions, *answered.*',
    askLabel: 'Something else? Ask us',
    items: [
      { question: 'Can we hire you for just one service?', answer: 'Yes. Every service can be taken on its own as a project, or combined with others.' },
      { question: 'Do you only advise, or also execute?', answer: 'Both. We set the direction, then work hands-on with your team and partners to deliver it.' },
      { question: "Do you work with businesses that haven't launched?", answer: 'Yes. Concept development and feasibility is often where we start.' },
      { question: 'Where do you work?', answer: '{serviceArea}' },
      { question: 'How are fees structured?', answer: '{feeApproach}' },
    ],
  },
}

export const property = {
  seo: {
    title: 'Property Operations & Management',
    description:
      'Property management for boutique stays, villas, homestays, B&Bs and second homes: listings, pricing, bookings, guests, housekeeping and reviews, handled for you.',
  },
  hero: {
    crumb: 'Property management',
    title: 'Your property,\n*fully looked after.*',
    lede: 'For owners who want their space to earn, without running it day to day.',
    ctaLabel: 'List my property',
    secondaryLabel: 'How it works',
    image: photo('reading', 'A guest reading on a blanket in a flowering garden'),
  },
  types: {
    eyebrow: 'Properties we manage',
    heading: 'Five kinds of *places.*',
    items: [
      { title: 'Boutique stays & homestays', image: photo('reading') },
      { title: 'Villas & holiday homes', image: photo('grove') },
      { title: 'Bed & breakfasts', image: photo('sunset-picnic') },
      { title: 'Independent properties', image: photo('path') },
      { title: 'Second homes & unused spaces', image: photo('lawn') },
    ],
  },
  handle: {
    eyebrow: 'What we take care of',
    heading: 'Ten things, *off your plate.*',
    note: 'From the first listing to the last review.',
    items: [
      { title: 'Onboarding & assessment', icon: 'clipboard' },
      { title: 'Listing & positioning', icon: 'tag' },
      { title: 'Pricing & revenue', icon: 'growth' },
      { title: 'Bookings & reservations', icon: 'calendar' },
      { title: 'Guest communication', icon: 'chat' },
      { title: 'Check-in & check-out', icon: 'key' },
      { title: 'Housekeeping & maintenance', icon: 'broom' },
      { title: 'Guest experiences', icon: 'star5' },
      { title: 'Vendors & staff', icon: 'team' },
      { title: 'Reviews & improvement', icon: 'thumb' },
    ],
  },
  roles: {
    eyebrow: 'Who does what',
    heading: 'Your part is *simple.*',
    youLabel: 'You',
    youHeading: 'Own it, *enjoy it.*',
    you: ['Share your property and goals', 'Approve key decisions', 'Get regular updates', 'Earn from your space'],
    usLabel: 'Us',
    usHeading: 'Run it, *every day.*',
    us: ['Listings, pricing and bookings', 'Every guest, before, during and after', 'Housekeeping, upkeep and vendors', 'Reviews and steady improvement'],
  },
  steps: {
    eyebrow: 'How it works',
    heading: 'Live in *four steps.*',
    items: [
      { title: 'Visit & assess', text: 'We see the space and how it runs.' },
      { title: 'Set up', text: 'Listings, pricing, team and vendors.' },
      { title: 'Go live', text: 'Bookings open, guests arrive.' },
      { title: 'Run & improve', text: 'Day to day, with regular updates.' },
    ],
  },
  outcomes: {
    eyebrow: 'What owners get',
    heading: 'More from *your space.*',
    items: [
      { title: 'Steady income', text: 'Pricing and bookings, managed for you.', icon: 'growth' },
      { title: 'Happy guests', text: 'Care and experiences that earn good reviews.', icon: 'heart' },
      { title: 'Your time back', text: 'No calls, cleaners or check-ins to chase.', icon: 'sun' },
    ],
  },
  properties: { eyebrow: 'Our properties', heading: 'Places *we look after.*' },
  faq: {
    eyebrow: 'Questions',
    heading: 'Owners *often ask.*',
    askLabel: 'Something else? Ask us',
    items: [
      { question: 'My property is already listed. Can you help?', answer: 'Yes. We can take over operations or improve what is already running.' },
      { question: 'Who looks after the guests?', answer: 'We do: communication, check-in and check-out, support and their experience.' },
      { question: 'Do you handle cleaning and repairs?', answer: 'Yes. We coordinate housekeeping, maintenance, vendors and staff.' },
      { question: 'Which locations do you cover?', answer: '{serviceArea}' },
      { question: 'How are fees structured?', answer: '{propertyFeeModel}' },
    ],
  },
}

export const experiences = {
  seo: {
    title: 'Experiences',
    description:
      'Retreats, tables, workshops and gatherings, created with and for hospitality brands. Experiences guests book and audiences remember.',
  },
  hero: {
    crumb: 'Experiences',
    title: 'Moments worth\n*travelling for.*',
    lede: 'Retreats, tables, workshops and gatherings, created with and for hospitality brands.',
    ctaLabel: 'Plan an experience',
    image: photo('sunset-picnic', 'Guests gathered for a picnic under a tree at sunset'),
  },
  formats: {
    eyebrow: 'What we create',
    heading: 'Six kinds of *moments.*',
    items: [
      { title: 'Retreats', text: 'Slow stays with a theme', chips: ['Wellness', 'Writing', 'Digital detox'], image: photo('reading') },
      { title: 'Food & table', text: 'Meals that become memories', chips: ['Long tables', 'Tastings', 'Cook-alongs'], image: photo('sunset-picnic') },
      { title: 'Workshops', text: 'Make something to take home', chips: ['Crafts', 'Art', 'Skills'], image: photo('workshop') },
      { title: 'Nature & trails', text: 'Walks, farms and open air', chips: ['Farm visits', 'Trails', 'Sunrise walks'], image: photo('farm-walk') },
      { title: 'Gatherings', text: 'Celebrations worth the trip', chips: ['Festivals', 'Parties', 'Socials'], image: photo('party-games') },
      { title: 'Brand pop-ups', text: 'Collaborations people join in', chips: ['Launches', 'Pop-ups', 'Partnerships'], image: photo('illustrated') },
    ],
  },
  audiences: {
    eyebrow: "Who it's for",
    heading: 'Two ways *to work with us.*',
    items: [
      { label: 'For properties', title: 'Experiences your guests book.', points: ['Signature stay moments', 'Seasonal programmes', 'Add-ons that earn'], linkLabel: 'See property management', href: '/property-management', image: photo('reading') },
      { label: 'For brands', title: 'Events your audience remembers.', points: ['Launches & pop-ups', 'Collaborations', 'Campaign moments'], linkLabel: 'See the experiential service', href: '/what-we-do/experiential-marketing-events', image: photo('garden-dance') },
    ],
  },
  upcoming: { eyebrow: 'Coming up', heading: 'Upcoming *experiences.*', enquireLabel: 'Enquire' },
  moments: {
    eyebrow: 'Moments',
    heading: 'From past *experiences.*',
    linkLabel: 'See our work',
    /** Photos from real past experiences. Leave empty until you have them. */
    gallery: [] as ReturnType<typeof photo>[],
  },
  partners: {
    eyebrow: 'Create with us',
    heading: 'Are you a maker, *chef or guide?*',
    text: 'We work with local people who make experiences special.',
    ctaLabel: 'Partner with us',
    items: ['Chefs & home cooks', 'Artists & makers', 'Musicians', 'Nature guides', 'Wellness teachers', 'Venues & farms'],
  },
}

export const work = {
  seo: {
    title: 'Work',
    description: 'Selected projects across hospitality consulting, experiences and events, and property management.',
  },
  hero: { crumb: 'Work', title: 'Selected\n*work.*', lede: 'Projects across consulting, experiences and property management.' },
  featured: { label: 'Featured', ctaLabel: 'Read the case study' },
  all: { eyebrow: 'All projects', heading: 'Browse by *type.*', allLabel: 'All' },
  clients: { eyebrow: 'Clients & partners', heading: "Who we've *worked with.*" },
  /** Section headings used on every case study page. */
  caseStudy: {
    overview: { eyebrow: 'Overview', heading: 'The project *in brief.*' },
    challenge: { eyebrow: 'The challenge', heading: 'What needed *to change.*' },
    approach: { eyebrow: 'Our approach', heading: 'Three ideas *behind it.*' },
    process: { eyebrow: 'The process', heading: 'Phase by *phase.*' },
    services: { eyebrow: 'Services involved', heading: 'What we *brought in.*' },
    execution: { eyebrow: 'Execution', heading: 'On *the ground.*' },
    results: { eyebrow: 'Results', heading: 'What *changed.*' },
    learnings: { eyebrow: 'Learnings', heading: 'What we *learned.*' },
    credits: { eyebrow: 'Credits', heading: 'The people *behind it.*' },
    nextLabel: 'Next project',
    backLabel: 'Back to all work',
  },
}

export const journal = {
  seo: {
    title: 'Journal',
    description: 'Practical notes on experiences, guests, spaces and running a hospitality business.',
  },
  hero: { crumb: 'Journal', title: 'Ideas for\n*hospitality.*', lede: 'Practical notes on experiences, guests, spaces and running the business.' },
  featured: { label: 'Featured', ctaLabel: 'Read article' },
  latest: { eyebrow: 'Latest', heading: 'Read by *topic.*', allLabel: 'All', moreLabel: 'Load more articles' },
  newsletter: { eyebrow: 'Newsletter', heading: 'The next note, *in your inbox.*', placeholder: 'Your email address', buttonLabel: 'Subscribe' },
}

export const contact = {
  seo: {
    title: 'Contact',
    description:
      'Tell us about your idea, business, experience or property. House of Aikyaa replies personally with clear next steps.',
  },
  hero: {
    crumb: 'Contact',
    title: "Let's build\n*something together.*",
    lede: 'An idea, a growing business, an experience to plan or a property to manage. Tell us where you are.',
  },
  routes: [
    { key: 'idea', title: 'I have an idea', text: 'Starting something new', icon: 'sprout', tint: 'peach' },
    { key: 'grow', title: 'I run a business', text: 'Ready to grow or reset', icon: 'growth', tint: 'sage' },
    { key: 'exp', title: "I'm planning an experience", text: 'Events, campaigns, collaborations', icon: 'sparkle', tint: 'butter' },
    { key: 'prop', title: 'I have a property', text: 'Rent it out, run it better', icon: 'key', tint: 'mist' },
  ],
  form: {
    eyebrow: 'Send a message',
    heading: 'Tell us *a little.*',
    topics: [
      { value: 'idea', label: 'Starting a new business' },
      { value: 'grow', label: 'Growing an existing business' },
      { value: 'exp', label: 'Planning an experience or event' },
      { value: 'prop', label: 'Property management' },
      { value: 'other', label: 'Something else' },
    ],
    buttonLabel: 'Send message',
    successMessage: "Thank you. Your message is with us and we'll be in touch soon.",
    image: photo('grove', 'A path through old trees'),
  },
  next: {
    title: 'What happens next',
    steps: [
      { title: 'We read it', text: 'A real person, not a bot.' },
      { title: 'We call you', text: 'A short chat to understand where you are.' },
      { title: 'We suggest a way forward', text: 'Clear next steps, no pressure.' },
    ],
  },
  faq: {
    eyebrow: 'Before you write',
    heading: 'Quick *answers.*',
    askLabel: '',
    items: [
      { question: 'Do you take on small projects?', answer: 'Yes. You can bring us in for a single service or one event, as well as larger, end-to-end work.' },
      { question: 'What should I include in my message?', answer: "Where you are now, what you'd like to achieve and any timelines. A few lines is enough to start." },
      { question: 'Do we need to meet in person?', answer: '{meetingApproach}' },
      { question: 'Which locations do you cover?', answer: '{serviceArea}' },
    ],
  },
}

export const pageDefaults = { settings, home, about, whatWeDo, property, experiences, work, journal, contact }
export type PageKey = keyof typeof pageDefaults
