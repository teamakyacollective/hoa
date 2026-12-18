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
  footerBlurb: 'Good hospitality begins with a good idea. Building it takes the right understanding.',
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
    heading: "Wherever you are in your journey, *we'd love to hear about it.*",
    image: photo('grove', ''),
    routes: [
      { label: 'I have an idea or a business', route: 'idea' },
      { label: 'I want to create an experience', route: 'exp' },
      { label: 'I have a property to manage', route: 'prop' },
    ],
  },
  menu: {
    megaEyebrow: 'Hospitality & Experiential Consulting',
    propertyTitle: 'Property Operations & Management',
    propertyText: "Own a property? We'll take care of running it.",
    propertyImage: photo('reading', ''),
  },
}

export const home = {
  seo: { title: '', description: '' },
  hero: {
    line1: 'Good hospitality begins',
    line2: '*with a good idea.*',
    sub: 'Building it takes the right understanding. From conceptualisation and planning to operations and business development, we bring ideas, people and possibilities together.',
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
      { text: 'businesses', image: photo('garden-dance') },
    ],
    end: 'together',
    term: 'Aikyaa',
    definition: 'Sanskrit for unity, reflecting our approach: one collaborative partner from the first idea to everyday operations.',
  },
  ways: {
    eyebrow: 'Two ways we help',
    heading: 'Building a business ~or managing~ *a property?*',
    cards: [
      {
        tag: '01 · Consulting',
        title: 'Hospitality & Experiential Consulting',
        text: 'From developing the first idea to bringing it to life, we offer strategic guidance and hands-on execution across hospitality and travel ventures.',
        chips: ['Founders', 'Hotels & resorts', 'Restaurants & cafés', 'Travel brands'],
        image: photo('workshop', 'Guests at a workshop'),
        href: '/what-we-do',
      },
      {
        tag: '02 · Property',
        title: 'Property Operations & Management',
        text: 'We take care of the day-to-day running of your property, from listings and guest communication to on-ground operations and reviews.',
        chips: ['Property owners', 'Boutique stays', 'Homestays', 'Villas'],
        image: photo('reading', 'A guest reading on a lawn'),
        href: '/property-management',
      },
    ],
  },
  services: {
    eyebrow: 'What we do',
    heading: 'Many services. ~One~ *partner.*',
    intro: 'Bring us in for one requirement or work with us across the entire business. We bring together the right expertise and execution to help your hospitality or travel venture take shape and grow.',
    coreLabel: '✦ Our core specialism',
    coreHeading: 'Experiential Marketing & *Event Curation*',
    coreText: 'Creating engaging events, brand experiences and meaningful collaborations that bring people together.',
    coreImage: photo('party-games', 'Guests playing games at a garden party'),
    photo1: { image: photo('farm-walk', 'Guests on a farm walk'), chip: 'Guest journeys', symbol: '◎' },
    photo2: { image: photo('illustrated', 'An illustrated brand campaign in a garden'), chip: 'Brand campaigns', symbol: '✦' },
    whoHeading: 'Who we *work with*',
    who: [
      'Aspiring entrepreneurs & founders',
      'Hotels & resorts',
      'Homestays & boutique properties',
      'Restaurants & cafés',
      'Retreats & wellness spaces',
      'Travel brands & experience businesses',
      'Property owners & investors',
    ],
  },
  experiences: {
    eyebrow: 'Our speciality',
    heading: 'Experiences that bring brands *closer to people.*',
    text: 'We conceptualise and bring experiences to life that go beyond the ordinary. From brand launches and collaborations to cultural and hyperlocal experiences, we create opportunities for people to engage with brands in more meaningful and memorable ways.',
    list: [
      { title: 'Events & launches', text: 'Brand moments, new offerings, milestones', image: photo('sunset-picnic') },
      { title: 'Brand collaborations', text: 'Complementary brands, shared audiences', image: photo('illustrated') },
      { title: 'Cultural & hyperlocal', text: 'Local traditions and place-led stories', image: photo('garden-dance') },
    ],
    ctaLabel: 'Plan your experience',
    image1: photo('sunset-picnic', 'Guests at a sunset picnic'),
    image2: photo('garden-dance', 'Guests dancing on a lawn'),
    chip1: 'Events & launches',
    chip2: 'Collaborations',
  },
  property: {
    eyebrow: 'Property Operations & Management',
    heading: 'Your property, *well managed.*',
    text: 'For property owners who want to make the most of their space without being involved in its day-to-day operations.',
    typesHeading: 'Properties we manage',
    types: [
      { label: 'Boutique stays & homestays', icon: 'home' },
      { label: 'Villas & holiday homes', icon: 'villa' },
      { label: 'Bed & breakfasts', icon: 'bed' },
      { label: 'Independent hospitality properties', icon: 'building' },
      { label: 'Second homes & unused properties', icon: 'homePlus' },
    ],
    ctaLabel: 'Request your property assessment',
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
    heading: 'The whole stay, *from first listing to last review.*',
    intro: 'We take care of the details involved in running your property, keeping it guest-ready, well-managed and working smoothly.',
    stages: [
      { title: 'Getting ready', tint: 'peach', image: photo('path'), items: ['Property onboarding & assessment', 'Listing & positioning', 'Pricing & revenue'] },
      { title: 'Filling the calendar', tint: 'butter', image: photo('reading'), items: ['Bookings & reservations', 'Guest communication'] },
      { title: 'During the stay', tint: 'sage', image: photo('sunset-picnic'), items: ['Check-in & check-out', 'Housekeeping & maintenance', 'Guest experience'] },
      { title: 'Behind the scenes', tint: 'mist', image: photo('grove'), items: ['Vendor & staff coordination', 'Reviews & improvements'] },
    ],
  },
  work: { eyebrow: 'Our work', heading: "Moments we've *brought together.*", ctaLabel: 'See all work' },
  how: {
    eyebrow: 'How we work',
    heading: '~As involved as~ *you need us to be.*',
    steps: [
      { title: 'Consultation', text: 'Get the clarity and direction you need through focused discussions, assessments and strategic recommendations.', note: '' },
      { title: 'Project-based engagement', text: "Bring us in for a defined requirement, whether it's developing a concept, building a brand or curating an event.", note: '' },
      { title: 'End-to-end development', text: 'Work with us from the initial idea through planning, development, launch and business growth.', note: '' },
      { title: 'Ongoing management', text: 'Entrust us with the day-to-day operations and management of your hospitality property under an agreed arrangement.', note: 'For property owners' },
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
    lede: 'A hospitality and experiential business consultancy, bringing ideas, people and expertise together to build and grow hospitality and travel ventures.',
    image: photo('grove', 'A grove of old trees with a path through it'),
  },
  /** Real numbers only. Leave empty until you have them. */
  stats: [] as { value: string; label: string }[],
  who: {
    eyebrow: 'Who we are',
    heading: 'Strategy and execution, *under one roof.*',
    points: ['Business thinking, creative development and practical execution', 'Consulting, experiential marketing and property operations', 'Bring us in for one requirement or the larger journey'],
    image: photo('workshop'),
  },
  story: {
    eyebrow: 'Our story',
    heading: 'Why we *started.*',
    lede: 'The name Aikyaa comes from the Sanskrit word for unity or oneness. It reflects a simple belief: different people, ideas and areas of expertise can come together to create something more meaningful.',
    text: 'Building a hospitality business involves many connected parts. The concept, space, people, guest experience, marketing and everyday operations all influence one another. Yet these are often approached separately, with different teams handling different stages. We started House of Aikyaa to bring these pieces closer together: one collaborative partner who understands the bigger picture, while paying attention to the details that make a business work.',
    image: photo('sunset-picnic'),
  },
  why: {
    eyebrow: 'Why work with us',
    heading: 'One partner, *different areas of expertise.*',
    items: [
      { title: 'One partner, start to finish', text: 'Bring together planning, development, experiences and operations without having to coordinate multiple disconnected teams.', tint: 'peach' },
      { title: 'Practical, not just advisory', text: 'Our recommendations are shaped by operational needs, guest expectations and commercial considerations.', tint: 'sage' },
      { title: 'Experiences at the core', text: 'A strong focus on experiential marketing, events and meaningful ways for businesses to connect with people.', tint: 'butter' },
      { title: 'Built around your needs', text: 'Whether you need help with one specific requirement or support across the entire journey, our involvement is shaped around your project.', tint: 'mist' },
    ],
  },
  team: { eyebrow: 'The people behind Aikyaa', heading: 'Different backgrounds. *A shared approach.*' },
  expertise: {
    eyebrow: 'What we bring together',
    heading: 'Different expertise. *One connected approach.*',
    items: [
      { title: 'Plan', text: 'Concept development · Feasibility · Legal & compliance · Space planning', image: photo('path'), href: '/what-we-do' },
      { title: 'Build', text: 'HR & staffing · Menu engineering · Guest experience design', image: photo('workshop'), href: '/what-we-do' },
      { title: 'Grow', text: 'Revenue optimisation · Branding · Marketing', image: photo('reading'), href: '/what-we-do' },
      { title: 'Experiences', text: 'Events · Brand collaborations · Experiential campaigns · Cultural experiences', image: photo('party-games'), href: '/experiences' },
      { title: 'Operate', text: 'Property operations · Guest management · Day-to-day management', image: photo('lawn'), href: '/property-management' },
    ],
  },
  method: {
    eyebrow: 'How we work',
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
    title: 'Built for\n*hospitality & travel.*',
    lede: 'From developing a business idea to strengthening an established venture, we bring together the expertise, planning and hands-on support needed to build and grow hospitality and travel businesses.',
    image: photo('sunset-picnic', 'Guests gathered for a picnic under a tree at sunset'),
    doorA: 'Consulting',
    doorANote: '9 services',
    doorB: 'Property management',
  },
  services: { eyebrow: 'A · Consulting', heading: 'Many services. *One house.*', note: 'Different businesses need different kinds of support. Bring us in for a specific requirement or work with us across multiple aspects of your business.' },
  core: {
    eyebrow: 'Our core specialism',
    heading: 'Experiences people *remember.*',
    chips: ['Experiences', 'Events', 'Brand collaborations', 'Campaigns'],
    text: 'Our focus is on creating stronger brand recall, deeper audience engagement and opportunities for meaningful connections.',
    ctaLabel: 'See our experiences',
    image: photo('garden-dance', 'Guests dancing on a lawn at an outdoor event'),
  },
  picker: {
    eyebrow: 'Who we work with',
    heading: 'Where are you *starting from?*',
    beginLabel: "We'd usually begin with",
    moreLabel: 'Not sure where to begin? Let\'s talk',
    tabs: [
      { tab: 'New business', icon: 'sprout', title: 'Aspiring entrepreneurs & founders', text: 'Developing an idea into a business.', image: photo('path'), services: ['concept-development', 'legal-compliance', 'space-design-planning'] },
      { tab: 'Hotels & resorts', icon: 'bed2', title: 'Hotels & resorts', text: 'Strengthening operations, positioning and guest experiences.', image: photo('reading'), services: ['guest-experience-design', 'revenue-optimisation', 'hr-staffing'] },
      { tab: 'Homestays', icon: 'house', title: 'Homestays & boutique properties', text: 'Developing distinctive stays and hospitality offerings.', image: photo('farm-walk'), services: ['guest-experience-design', 'branding-social-media', 'revenue-optimisation'] },
      { tab: 'Restaurants & cafés', icon: 'utensils', title: 'Restaurants & cafés', text: 'Building concepts and improving dining experiences.', image: photo('sunset-picnic'), services: ['menu-engineering', 'space-design-planning', 'hr-staffing'] },
      { tab: 'Retreats & wellness', icon: 'sprout', title: 'Retreats & wellness spaces', text: 'Developing spaces and experiences around hospitality and wellbeing.', image: photo('grove'), services: ['space-design-planning', 'guest-experience-design', 'experiential-marketing-events'] },
      { tab: 'Travel brands', icon: 'compass', title: 'Travel brands & experience businesses', text: 'Building travel products, offerings and experiences.', image: photo('lawn'), services: ['experiential-marketing-events', 'branding-social-media', 'guest-experience-design'] },
      { tab: 'Property owners', icon: 'key', title: 'Property owners & investors', text: 'Exploring and developing hospitality-led property ventures.', image: photo('party-games'), services: ['property', 'revenue-optimisation', 'guest-experience-design'] },
    ],
  },
  property: {
    eyebrow: 'B · Property operations',
    heading: "Own a property? *We'll take care of running it.*",
    types: [
      { label: 'Boutique stays & homestays', icon: 'house' },
      { label: 'Villas & holiday homes', icon: 'villa2' },
      { label: 'Bed & breakfasts', icon: 'bed2' },
      { label: 'Independent hospitality properties', icon: 'door' },
      { label: 'Second homes & unused properties', icon: 'key' },
    ],
    ctaLabel: 'Explore property management',
    image: photo('reading'),
  },
  ways: {
    eyebrow: 'Ways to work with us',
    heading: 'As involved as *you need us to be.*',
    items: [
      { title: 'Consultation', text: 'Get the clarity and direction you need through focused discussions, assessments and strategic recommendations.', bestFor: 'Clarity and direction', tint: 'peach' },
      { title: 'Project-based engagement', text: "Bring us in for a defined requirement, whether it's developing a concept, building a brand or curating an event.", bestFor: 'A defined requirement', tint: 'sage' },
      { title: 'End-to-end development', text: 'Work with us from the initial idea through planning, development, launch and business growth.', bestFor: 'Idea through to growth', tint: 'butter' },
      { title: 'Ongoing management', text: 'Entrust us with the day-to-day operations and management of your hospitality property under an agreed arrangement.', bestFor: 'Property owners', tint: 'mist' },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Questions, *answered.*',
    askLabel: 'Have something in mind? Let\'s talk',
    items: [
      { question: 'Can we hire you for just one service?', answer: 'Absolutely. You can engage us for an individual service or combine multiple services depending on your requirements. We offer both project-based and ongoing arrangements.' },
      { question: 'Do you only advise, or do you also execute?', answer: 'Both. Our involvement depends on the nature of the project. We can provide strategic guidance and recommendations, work alongside your team or take a hands-on role in planning and execution.' },
      { question: "Do you work with businesses that haven't launched yet?", answer: 'Yes. We work with aspiring entrepreneurs and founders at the early stages of developing a hospitality or travel venture. This can include concept development, feasibility, planning, legal and compliance requirements, space planning and launch support.' },
      { question: 'Where do you work?', answer: 'We are based in Bangalore, India and work with hospitality and travel businesses across India and internationally. The scope and nature of our involvement depend on the project.' },
      { question: 'How are fees structured?', answer: 'Our fees depend on the scope of work, project requirements and level of involvement. We offer project-based consulting, individual service engagements and ongoing arrangements. Property management fees are discussed separately based on the property and operational requirements.' },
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
    title: 'Your property,\n*well managed.*',
    lede: 'For property owners who want to make the most of their space without being involved in its day-to-day operations.',
    ctaLabel: 'List my property',
    secondaryLabel: 'How it works',
    image: photo('reading', 'A guest reading on a blanket in a flowering garden'),
  },
  types: {
    eyebrow: 'Properties we manage',
    heading: 'Different spaces. *One reliable management partner.*',
    items: [
      { title: 'Boutique stays & homestays', image: photo('reading') },
      { title: 'Villas & holiday homes', image: photo('grove') },
      { title: 'Bed & breakfasts', image: photo('sunset-picnic') },
      { title: 'Independent hospitality properties', image: photo('path') },
      { title: 'Second homes & unused properties', image: photo('lawn') },
    ],
  },
  handle: {
    eyebrow: 'What we take care of',
    heading: 'From getting ready *to looking after every guest.*',
    note: "We manage the different aspects of running a hospitality property, so you don't have to coordinate multiple people and processes yourself.",
    items: [
      { title: 'Property onboarding & assessment', icon: 'clipboard' },
      { title: 'Listing & positioning', icon: 'tag' },
      { title: 'Pricing & revenue management', icon: 'growth' },
      { title: 'Bookings & reservations', icon: 'calendar' },
      { title: 'Guest communication', icon: 'chat' },
      { title: 'Check-in & check-out', icon: 'key' },
      { title: 'Housekeeping & maintenance', icon: 'broom' },
      { title: 'Guest experience coordination', icon: 'star5' },
      { title: 'Staff & vendor coordination', icon: 'team' },
      { title: 'Reviews & continuous improvement', icon: 'thumb' },
    ],
  },
  roles: {
    eyebrow: 'Who does what',
    heading: 'Your property. *Our responsibility to manage it well.*',
    youLabel: 'You',
    youHeading: 'The *property owner*',
    you: [
      'Share your property, expectations and management goals.',
      'Provide property access and necessary documents.',
      'Approve key decisions, expenses and major repairs.',
      'Stay informed through regular operational and performance updates.',
      'Receive the agreed property earnings after applicable expenses and management fees.',
    ],
    usLabel: 'Us',
    usHeading: 'House of *Aikyaa*',
    us: [
      'Manage listings, pricing, availability and bookings.',
      'Handle guest communication and reservation coordination.',
      'Oversee check-ins, check-outs and housekeeping.',
      'Coordinate staff, vendors and routine property upkeep.',
      'Monitor guest feedback and work on improvements.',
      'Keep you updated on bookings, operations and property performance.',
    ],
  },
  steps: {
    eyebrow: 'How it works',
    heading: 'From onboarding *to everyday management.*',
    items: [
      { title: 'Visit & assess', text: 'We understand the property, assess its readiness and discuss your expectations, requirements and goals.' },
      { title: 'Prepare & set up', text: 'We plan the listing, pricing, operational requirements, staff and vendor arrangements needed to get the property ready.' },
      { title: 'Go live', text: 'Once the property is ready, we publish the listings, manage availability and begin accepting reservations.' },
      { title: 'Manage & improve', text: 'We oversee day-to-day operations, guest experiences, property upkeep and performance, with regular updates to you.' },
    ],
  },
  outcomes: {
    eyebrow: 'What property owners get',
    heading: 'More from your property, *with less to manage.*',
    items: [
      { title: 'Additional income opportunities', text: 'Make your property available to paying guests through a planned booking and pricing strategy.', icon: 'growth' },
      { title: 'Better guest experiences', text: 'Consistent communication, housekeeping and on-ground coordination.', icon: 'heart' },
      { title: 'Time & effort saved', text: 'Less involvement in everyday bookings, guest requests and property operations.', icon: 'sun' },
      { title: 'Well-maintained property', text: 'Regular attention to upkeep, maintenance and guest readiness.', icon: 'broom' },
    ],
  },
  properties: { eyebrow: 'Our properties', heading: 'Places *we look after.*' },
  faq: {
    eyebrow: 'Questions',
    heading: 'Questions property owners *often ask.*',
    askLabel: "Still have questions? Let's talk about your property.",
    items: [
      { question: 'My property is already listed. Can you still help?', answer: 'Yes. We can take over day-to-day operations, review your existing listings and pricing, or help improve the way your property is managed.' },
      { question: 'Who looks after the guests?', answer: 'We manage guest enquiries, bookings, pre-arrival communication and guest support during the stay. On-ground guest assistance is coordinated based on the property\'s location and staffing arrangement.' },
      { question: 'Do you handle cleaning and repairs?', answer: 'Yes. We coordinate housekeeping, routine maintenance and repair requirements through the property\'s staff and service providers. The responsibilities and costs are agreed upon before onboarding.' },
      { question: 'Which locations do you cover?', answer: 'We work with properties across different locations in India. Each enquiry is assessed based on the property\'s location, accessibility and availability of reliable on-ground support.' },
      { question: 'How are your management fees structured?', answer: 'Fees depend on the property, location and level of operational involvement required. We discuss the management scope, fees and commercial terms with you before beginning.' },
      { question: 'Can I choose only certain services?', answer: 'Yes. You can engage us for specific requirements such as listing and pricing, booking management or guest coordination, or opt for complete property operations and management.' },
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
    lede: 'From wellness retreats and food experiences to creative workshops and local gatherings, we bring people together through experiences rooted in places, people and shared interests.',
    ctaLabel: 'Explore upcoming experiences',
    image: photo('sunset-picnic', 'Guests gathered for a picnic under a tree at sunset'),
  },
  formats: {
    eyebrow: 'What we create',
    heading: 'Different interests. *Different ways to experience a place.*',
    items: [
      { title: 'Retreats', text: 'Time away for rest, reflection and a change of pace.', chips: ['Wellness', 'Writing', 'Digital detox'], image: photo('reading') },
      { title: 'Food & table', text: 'Experiences that bring people together over food.', chips: ['Long tables', 'Tastings', 'Cook-alongs'], image: photo('sunset-picnic') },
      { title: 'Workshops', text: 'Learn a skill, explore an art form or make something of your own.', chips: ['Crafts', 'Art', 'Creative skills'], image: photo('workshop') },
      { title: 'Nature & trails', text: 'Get closer to the outdoors and the stories of a place.', chips: ['Farm visits', 'Nature trails', 'Sunrise walks'], image: photo('farm-walk') },
      { title: 'Gatherings', text: 'Come together for celebrations, festivals and shared moments.', chips: ['Festivals', 'Celebrations', 'Social gatherings'], image: photo('party-games') },
      { title: 'Brand experiences', text: 'Discover brands through engaging events and collaborations.', chips: ['Launches', 'Pop-ups', 'Brand collaborations'], image: photo('illustrated') },
    ],
  },
  audiences: {
    eyebrow: 'Who we create with',
    heading: 'Experiences for guests. *Opportunities for brands and properties.*',
    items: [
      { label: 'For hospitality properties', title: 'Give guests more reasons to visit, stay longer and return.', points: ['Signature guest experiences', 'Seasonal programmes and special events', 'Bookable activities and stay add-ons'], linkLabel: 'Explore property management', href: '/property-management', image: photo('reading') },
      { label: 'For brands & businesses', title: 'Create opportunities for your audience to engage with your brand beyond the usual.', points: ['Brand launches and pop-ups', 'Collaborative experiences', 'Events and experiential campaigns'], linkLabel: 'Explore experiential marketing', href: '/what-we-do/experiential-marketing-events', image: photo('garden-dance') },
    ],
  },
  upcoming: { eyebrow: 'Coming up', heading: 'Upcoming *experiences.*', enquireLabel: 'Enquire' },
  moments: {
    eyebrow: 'Moments',
    heading: "Moments *we've created.*",
    linkLabel: 'See our work',
    /** Photos from real past experiences. Leave empty until you have them. */
    gallery: [] as ReturnType<typeof photo>[],
  },
  partners: {
    eyebrow: 'Created with others',
    heading: 'Created with *local hosts & brands.*',
    text: 'Some are created by House of Aikyaa. Others are developed with hospitality properties, local hosts and brands.',
    ctaLabel: 'Partner with us',
    items: ['Chefs & home cooks', 'Artists & makers', 'Musicians', 'Nature guides', 'Wellness teachers', 'Venues & farms'],
  },
}

export const work = {
  seo: {
    title: 'Work',
    description: 'Selected projects across hospitality consulting, experiences and events, and property management.',
  },
  hero: { crumb: 'Work', title: 'Selected\n*work.*', lede: "A look at businesses and projects we've worked on." },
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
    lede: "Whether you're starting with an idea, developing a hospitality or travel business, planning an experience or looking for someone to manage your property, let's explore how we can work together.",
  },
  routes: [
    { key: 'idea', title: 'I have an idea or a business', text: 'Starting something new', icon: 'sprout', tint: 'peach' },
    { key: 'grow', title: 'I have an existing business', text: 'Identify gaps and grow', icon: 'growth', tint: 'sage' },
    { key: 'exp', title: 'I want to create an experience', text: 'Events, campaigns, collaborations', icon: 'sparkle', tint: 'butter' },
    { key: 'prop', title: 'I have a property to manage', text: 'Listings, bookings and guests', icon: 'key', tint: 'mist' },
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
      { question: "Do you work with businesses that haven't launched yet?", answer: 'Yes. We work with aspiring entrepreneurs and founders at the early stages of developing a hospitality or travel venture, including concept development, feasibility, planning and launch support.' },
      { question: 'Where do you work?', answer: 'We are based in Bangalore, India and work with hospitality and travel businesses across India and internationally.' },
      { question: 'How are fees structured?', answer: 'Our fees depend on the scope of work, project requirements and level of involvement. Property management fees are discussed separately.' },
    ],
  },
}

export const pageDefaults = { settings, home, about, whatWeDo, property, experiences, work, journal, contact }
export type PageKey = keyof typeof pageDefaults
