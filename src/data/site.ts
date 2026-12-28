const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (path === '/') return `${BASE_PATH}/`;
  return `${BASE_PATH}${path}`;
}

export const SITE = {
  name: 'Resa Games',
  tagline: 'Connecting players, one game at a time.',
  description:
    'Resa Games is a Bengaluru-based board game design studio and tabletop community. Creators of Khau Gali, hosts of Board Game Society, and partners for cafe game curation and tabletop events.',
  url: 'https://resagames.com',
  gaId: 'G-MHPHSWNT7F',
  city: 'Bengaluru, India',
  contact: {
    email: 'parag@studioresa.in',
    phoneDisplay: '+91 72592 07234',
    phoneRaw: '917259207234',
    instagramHandle: '@resa.games',
    instagramUrl: 'https://www.instagram.com/resa.games/',
    studioResaUrl: 'https://studioresa.in',
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.contact.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/games', label: 'Games' },
  { href: '/community', label: 'Community' },
  { href: '/about', label: 'About' },
] as const;

export const KHAU_GALI = {
  title: 'Khau Gali',
  status: 'Pre-Order Open',
  tagline: 'A fast-paced strategic card game about serving Indian street food to picky customers, hungry munchers, and vloggers.',
  pitch:
    'Race to plate iconic street foods from Ahmedabad, Bengaluru, Delhi, Indore, Kolkata, and Mumbai. Manage demanding foodies, dodge vloggers, and outserve rival stalls in a crisp, table-filling card game you can teach in two minutes.',
  websiteUrl: 'https://www.khaugalithegame.com/',
  preorderUrl: 'https://rzp.io/rzp/khaugali',
  specs: [
    { label: 'Players', value: '1–6' },
    { label: 'Play Time', value: '~25 min' },
    { label: 'Ages', value: '8+' },
  ],
  highlights: [
    'Featuring beloved street dishes from 5+ Indian cities',
    'Playtested across 200+ tables including TTOX 2026 & GAMX 2026',
    'Compact, travel-friendly box built for cafes, families, and game nights',
  ],
  cards: [
    { src: '/images/cards/benne-dosa.png', alt: 'Benne Dosa card from Khau Gali' },
    { src: '/images/cards/chole-bhature.png', alt: 'Chole Bhature card from Khau Gali' },
    { src: '/images/cards/golgappe.png', alt: 'Golgappe card from Khau Gali' },
    { src: '/images/cards/poha-jalebi.png', alt: 'Poha Jalebi card from Khau Gali' },
    { src: '/images/cards/puchka.png', alt: 'Puchka card from Khau Gali' },
    { src: '/images/cards/filter-kaapi.png', alt: 'Filter Kaapi card from Khau Gali' },
  ],
} as const;

export const BGS = {
  name: 'Board Game Society',
  shortName: 'BGS',
  location: 'North Bengaluru',
  venue: 'Dharitri Cafe',
  venueMapUrl: 'https://maps.app.goo.gl/ycY4wVSU9cyQhRRM9',
  whatsappGroupUrl: 'https://chat.whatsapp.com/J8JQz88u0lL0AFTniFGLbk',
  libraryUrl: 'https://sevenaces.github.io/bgs.github.io/',
  tagline: 'Weekly open-table board game meetups for curious beginners and seasoned strategists alike.',
  schedule: [
    {
      day: 'Thursday',
      time: '8:00 PM – 10:00 PM',
      venue: 'Dharitri Cafe',
      note: 'Mid-week wind-down with quick fillers, party games, and medium strategy.',
    },
    {
      day: 'Sunday',
      time: '4:00 PM – 6:00 PM',
      venue: 'Dharitri Cafe',
      note: 'Relaxed afternoon tables, great for first-timers and longer Euro or co-op games.',
    },
  ],
} as const;

export interface ServiceOffering {
  id: string;
  tag: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  whatsappMessage: string;
  emailSubject: string;
  emailBody: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    id: 'cafe-curation',
    tag: 'Hospitality',
    title: 'Game Curation for Cafes & Venues',
    summary:
      'Turn quiet tables into lively hangout spots. We curate a tailored shelf of durable, easy-to-learn board games matched to your crowd, table size, and vibe.',
    idealFor: 'Cafes, breweries, coworking lounges, boutique stays',
    deliverables: [
      'Custom game shelf selection across 2-player, group, and quick-play categories',
      'Sourcing & component protection guidance for high-traffic hospitality use',
      'Staff quick-teach cheat sheets and seasonal shelf refreshes',
    ],
    whatsappMessage:
      "Hi Parag! I'm reaching out via resagames.com. I'd love to discuss board game curation for our cafe/venue.",
    emailSubject: 'Cafe Game Curation Inquiry | Resa Games',
    emailBody:
      "Hi Parag,\n\nWe're interested in curating a board game library for our venue.\n\nVenue name & location:\nTypical crowd / table size:\n\nLooking forward to chatting!",
  },
  {
    id: 'venue-meetups',
    tag: 'Community',
    title: 'Community & Venue Meetups',
    summary:
      'Bring consistent, welcoming footfall to your space. We organize and host recurring public board game evenings backed by our Board Game Society network.',
    idealFor: 'Cafes, cultural spaces, libraries, neighborhood hubs',
    deliverables: [
      'End-to-end event hosting, game library bring-in, and rules teaching',
      'Community promotion across our Bengaluru tabletop network',
      'Beginner-friendly table matching so solo attendees feel right at home',
    ],
    whatsappMessage:
      "Hi Parag! I'm interested in hosting a community board game meetup at our venue.",
    emailSubject: 'Venue Meetup Partnership | Resa Games',
    emailBody:
      "Hi Parag,\n\nWe'd love to explore hosting a board game meetup at our space.\n\nVenue name & neighborhood:\nPreferred days / timings:\n\nLet's connect!",
  },
  {
    id: 'corporate-nights',
    tag: 'Events',
    title: 'Corporate & Private Game Nights',
    summary:
      'Skip awkward icebreakers. We design and facilitate high-energy, inclusive tabletop sessions that get teams laughing, collaborating, and thinking together.',
    idealFor: 'Team offsites, startup mixers, birthdays, private gatherings',
    deliverables: [
      'Curated mix of cooperative, social-deduction, and light strategy games',
      'Dedicated game masters to teach rules in minutes and keep energy high',
      'Scalable setups from intimate 10-person tables to 60+ person offsites',
    ],
    whatsappMessage:
      "Hi Parag! I'd like to inquire about a facilitated corporate or private board game night.",
    emailSubject: 'Corporate / Private Game Night Inquiry | Resa Games',
    emailBody:
      "Hi Parag,\n\nWe're planning a game night and would love Resa Games to host it.\n\nApproximate group size:\nPreferred date & location:\n\nThanks!",
  },
  {
    id: 'retail-wholesale',
    tag: 'Wholesale',
    title: 'Retail & Wholesale Partnerships',
    summary:
      'Stock Khau Gali (and upcoming Resa Games titles) in your store, cafe retail corner, or curated gift hamper.',
    idealFor: 'Board game cafes, indie bookstores, concept stores, corporate gifting',
    deliverables: [
      'Wholesale pricing tiers for cafes, bookstores, and specialty retailers',
      'Demo copy support and launch-night playtest tie-ins',
      'Custom bulk orders for festivals and corporate gifting',
    ],
    whatsappMessage:
      "Hi Parag! I'm interested in stocking Khau Gali / wholesale partnership with Resa Games.",
    emailSubject: 'Retail & Wholesale Inquiry | Khau Gali / Resa Games',
    emailBody:
      "Hi Parag,\n\nWe're interested in stocking Khau Gali / exploring a wholesale order.\n\nStore or organization name:\nEstimated quantity:\n\nBest regards,",
  },
];

export const HERO_SLIDES = [
  { src: '/images/gallery/5.jpg', alt: 'Players gathered around a busy convention hall playing Khau Gali' },
  { src: '/images/gallery/6.jpg', alt: 'Tabletop players focused on a match at a convention' },
  { src: '/images/gallery/8.jpg', alt: 'Family and friends playing Khau Gali together' },
  { src: '/images/gallery/0.jpg', alt: 'Friends laughing and shaking hands across a game table' },
  { src: '/images/gallery/3.jpg', alt: 'Evening board game night with Khau Gali on the table' },
  { src: '/images/gallery/7.jpg', alt: 'Cafe tabletop session with Khau Gali cards' },
] as const;

export const PLAYTEST_GALLERY = [
  { src: '/images/gallery/0.jpg', alt: 'Players gathered around a lively Khau Gali playtest table' },
  { src: '/images/gallery/1.jpg', alt: 'Khau Gali box and street food cards laid out on the table' },
  { src: '/images/gallery/2.jpg', alt: 'Hands playing street food cards during a tabletop session' },
  { src: '/images/gallery/3.jpg', alt: 'Friends smiling around a Khau Gali game night table' },
  { src: '/images/gallery/4.jpg', alt: 'Cafe table mid-game with Khau Gali cards' },
  { src: '/images/gallery/6.jpg', alt: 'Convention visitors deep in a round of Khau Gali' },
  { src: '/images/gallery/7.jpg', alt: 'Players strategizing over a round of Khau Gali at a cafe' },
  { src: '/images/gallery/8.jpg', alt: 'Family and friends playing Khau Gali at a tabletop convention' },
] as const;
