/**
 * Mock data mirroring the content shown in the design.
 * All access goes through lib/api.js so a real backend can replace it later.
 */

export const NAV_LINKS = [
  { href: '/', label: 'Explore', match: 'exact' },
  { href: '/events', label: 'Events' },
  { href: '/movies', label: 'Movies' },
  { href: '/sports', label: 'Sports' },
  { href: '/experiences', label: 'Experiences' },
];

export const CITIES = [
  { name: 'Surat', state: 'Gujarat' },
  { name: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Baroda', state: 'Gujarat' },
  { name: 'Rajkot', state: 'Gujarat' },
  { name: 'Navsari', state: 'Gujarat' },
  { name: 'Dhuva', state: 'Gujarat' },
  { name: 'Mumbai', state: 'Maharashtra' },
  { name: 'Delhi', state: 'Delhi' },
  { name: 'Pune', state: 'Maharashtra' },
  { name: 'Bengaluru', state: 'Karnataka' },
];

export const CATEGORY_TILES = [
  { label: 'Movies', href: '/movies', image: '/images/categories/movies.webp' },
  { label: 'Sports', href: '/sports', image: '/images/categories/sports.webp' },
  { label: 'Concerts', href: '/events?category=Music', image: '/images/categories/concerts.webp' },
  { label: 'Theatre', href: '/events?category=Theater', image: '/images/categories/theatre.webp' },
  { label: 'Activities', href: '/experiences?category=Activities', image: '/images/categories/activities.webp' },
  { label: 'Workspace', href: '/experiences?category=Workshops', image: '/images/categories/workspace.webp' },
  { label: 'Exhibitions', href: '/experiences?category=Exhibitions', image: '/images/categories/exhibitions.webp' },
  { label: 'More', href: '/events', image: '/images/categories/more.webp' },
];

export const FEATURED_SLIDES = [
  {
    slug: 'the-grand-musical-night',
    tags: ['Featured', 'Live in Surat', 'Comedy'],
    title: 'The Grand Musical Night',
    venue: 'Nilgiri, Mangal Nagar, Limbayat, Surat',
    when: 'Thu, 22 Oct 2026 at 8:20 PM',
    price: 799,
    rating: 4.5,
    reviews: 206,
    image: '/images/hero/navratri.webp',
    alt: 'The OG Navshakti poster with the festival performers',
  },
  {
    slug: 'the-grand-musical-night',
    tags: ['Featured', 'Live in Surat', 'Music'],
    title: 'Shubh Arambh Disco Dandiya',
    venue: 'Sardar Vallabhbhai Patel Indoor Stadium, Surat',
    when: 'Fri, 23 Oct 2026 at 7:00 PM',
    price: 999,
    rating: 4.8,
    reviews: 289,
    image: '/images/events/shubh-arambh-banner.webp',
    alt: "India's biggest Shubh Arambh Disco Dandiya festival",
  },
  {
    slug: 'the-grand-musical-night',
    tags: ['Featured', 'Live in Surat', 'Festival'],
    title: "Noida's Most Exciting Dandiya Nights",
    venue: 'Ikigai Farm, Surat',
    when: 'Sat, 24 Oct 2026 at 6:30 PM',
    price: 599,
    rating: 4.6,
    reviews: 143,
    image: '/images/hero/navratri.webp',
    alt: 'Dandiya Nights festival poster',
  },
];

export const EVENTS = [
  {
    slug: 'the-grand-musical-night',
    title: 'The Grand Musical Night',
    category: 'Music',
    organizer: 'Emiep',
    venue: 'Sardar Vallabhbhai Patel Indoor Stadium',
    address: '14, Sector 30 M Wide Main Rd, Block C, Sushant Lok Phase I, Sector 43, Gurugram, Haryana 122003, India',
    when: 'Thu, 22 Oct 2026 at 8:20 PM',
    weekday: 'THU',
    day: '20',
    month: 'JUN 24',
    price: 799,
    rating: 4.84,
    reviews: 289,
    duration: '3 hours',
    tags: ['Featured', 'Live in Surat', 'Comedy'],
    poster: '/images/events/dandiya-poster.webp',
    banner: '/images/events/shubh-arambh-banner.webp',
    thumb: '/images/events/shubh-arambh-poster.webp',
    description: [
      'Dandiya Dhamaal 2026 ft. Sapna Choudhary',
      'Get ready for a Navratri celebration in Noida. Dandiya Dhamaal 2026 ft. Sapna Choudhary brings three nights of Garba, music and festive energy with live performances, a packed dance floor and food stalls. Doors open at 6 PM, the first performance starts at 8:20 PM and the night closes with a special finale set.',
    ],
  },
];

const trendingTemplates = [
  { poster: '/images/events/poster.png', alt: 'Shubh Arambh festival poster', soldOut: true },
  { poster: '/images/events/poster-two.png', alt: 'Noida’s most exciting Dandiya Nights poster' },
];

export const TRENDING = trendingTemplates.map((t, i) => ({
  id: `trending-${i}`,
  slug: 'the-grand-musical-night',
  category: 'Music',
  organizer: 'Emiep',
  title: 'The Grand Musical Night',
  venue: 'Sardar Vallabhbhai Patel Indoor Stadium',
  weekday: 'THU',
  day: '20',
  month: 'JUN 24',
  price: 799,
  ...t,
}));

export const ORGANIZERS = [
  { name: 'Glow night events', image: '/images/organizers/glow.png', count: 12 },
  { name: 'Memontra', image: '/images/organizers/momentra.png', count: 12 },
  { name: 'Emiep', image: '/images/organizers/amiep.png', count: 12 },
  { name: 'Green Origin Events', image: '/images/organizers/evergreen.png', count: 12 },
  { name: 'Tempo Events', image: '/images/organizers/tempo.png', count: 12 },
];

export const VENUE_SPORTS = ['Football', 'Cricket', 'Badminton', 'Pickleball'];

export const VENUES = [
  { id: 'v1', name: 'Thrilling Escape Room', location: 'Bandra, Mumbai', sports: ['Cricket', 'Football', 'Badminton'], image: '/images/events/turf.webp' },
  { id: 'v2', name: 'Charming Art Gallery', location: 'Lajpat Nagar, Delhi', sports: ['Cricket', 'Football', 'Badminton'], image: '/images/events/turf.webp' },
  { id: 'v3', name: 'Energetic Adventure Park', location: 'Vastral, Ahmedabad', sports: ['Cricket', 'Football', 'Badminton'], image: '/images/events/turf.webp' },
  { id: 'v4', name: 'Tiring Sports Arena', location: 'Adajan, Surat', sports: ['Cricket', 'Football', 'Badminton'], image: '/images/events/turf.webp' },
];

export const HOT_THIS_WEEK = [0, 1, 2].map((i) => ({
  id: `hot-${i}`,
  slug: 'the-grand-musical-night',
  organizer: 'Maria Lopez',
  title: 'Tech Innovation Conference',
  venue: 'Silicon Valley Convention Center',
  poster: '/images/hero/navratri.webp',
  weekday: 'MON',
  day: '10',
  month: 'AUG 24',
}));

export const ARTISTS = [
  { name: 'Seedhe Maut', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/seedhe-maut.webp', tone: '#3d5c8a' },
  { name: 'Young Stunners', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/young-stunners.webp', tone: '#c4120f' },
  { name: '21 Savage', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/21-savage.webp', tone: '#0f5a4c' },
  { name: 'Samay Raina', genre: 'Standup Comedy', followers: '2.5m', image: '/images/artists/samay-raina.webp', tone: '#5a1f1b' },
  { name: 'Kendrick Lamar', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/kendrick-lamar.webp', tone: '#6a5442' },
];

export const COMING_UP_TABS = ['Today', 'Tomorrow', 'This weekend'];

export const COMING_UP = {
  Today: [
    { id: 'c1', organizer: 'Emiep', title: 'The Grand Musical Night', venue: 'Sardar Vallabhbhai Patel Indoor Stadium', when: 'Thu, 22 Oct 2026 at 8:20 PM' },
    { id: 'c2', organizer: 'Emiep', title: 'The Grand Musical Night', venue: 'Sardar Vallabhbhai Patel Indoor Stadium', when: 'Thu, 22 Oct 2026 at 8:20 PM' },
    { id: 'c3', organizer: 'Emiep', title: 'The Grand Musical Night', venue: 'Sardar Vallabhbhai Patel Indoor Stadium', when: 'Thu, 22 Oct 2026 at 8:20 PM' },
  ],
  Tomorrow: [
    { id: 'c4', organizer: 'Memontra', title: 'Acoustic Evenings Live', venue: 'Rangoli Garden, Vesu', when: 'Fri, 23 Oct 2026 at 7:30 PM' },
    { id: 'c5', organizer: 'Tempo Events', title: 'Stand-up Saturday Preview', venue: 'The Gateway Hall, Adajan', when: 'Fri, 23 Oct 2026 at 9:00 PM' },
  ],
  'This weekend': [
    { id: 'c6', organizer: 'Glow night events', title: 'Neon Garba Night', venue: 'Lal Darwaja Grounds', when: 'Sat, 24 Oct 2026 at 8:00 PM' },
    { id: 'c7', organizer: 'Green Origin Events', title: 'Sunday Farmers & Makers Market', venue: 'Riverfront Plaza', when: 'Sun, 25 Oct 2026 at 10:00 AM' },
    { id: 'c8', organizer: 'Emiep', title: 'The Grand Musical Night', venue: 'Sardar Vallabhbhai Patel Indoor Stadium', when: 'Sun, 25 Oct 2026 at 8:20 PM' },
  ],
};

export const COMING_UP_POSTER = '/images/events/shubh-arambh-poster.png';

/* ------------------------------ Listing pages ------------------------------ */

const EVENT_CATEGORIES = ['Music', 'Sports', 'Comedy', 'Workshops', 'Festivals', 'Theater', 'Food & Drink'];

export const EVENT_LIST = Array.from({ length: 12 }, (_, i) => ({
  id: `ev-${i}`,
  slug: 'the-grand-musical-night',
  organizer: 'Maria Lopez',
  title: 'Tech Innovation Conf.',
  venue: 'Silicon Valley Convention Center',
  poster: '/images/hero/navratri.webp',
  weekday: 'MON',
  day: '10',
  month: 'AUG 24',
  category: EVENT_CATEGORIES[i % EVENT_CATEGORIES.length],
  price: [450, 799, 1200, 650, 350, 999][i % 6],
  when: ['Today', 'This weekend', 'This week', 'This week', 'This weekend', 'Today'][i % 6],
}));

export const EVENT_FILTERS = [
  { key: 'category', title: 'Event categories', options: ['All Events', ...EVENT_CATEGORIES] },
  { key: 'date', title: 'Date', options: ['Any date & time', 'Today', 'This weekend', 'This week'] },
  { key: 'price', title: 'Price range', options: ['Any Price', 'Under ₹500', '₹500–₹1,000', '₹1,000+'] },
];

const LANGS = ['Hindi', 'Gujarati', 'English', 'Tamil', 'Telugu'];
const GENRES = ['Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Romance', 'Animation'];

export const MOVIE_LIST = Array.from({ length: 6 }, (_, i) => ({
  id: `mv-${i}`,
  title: 'Chhaava',
  language: 'Hindi',
  genre: 'Historical Action',
  genreKey: GENRES[i % GENRES.length],
  langKey: LANGS[i % LANGS.length],
  rating: 'UA 16+',
  poster: '/images/events/chhaava.webp',
}));

export const MOVIE_FILTERS = [
  { key: 'language', title: 'Languages', options: ['All Languages', 'Hindi', 'Gujarati', 'English', 'Tamil', 'Telugu', 'Theater', 'Food & Drink'] },
  { key: 'genre', title: 'Genres', options: ['All Genres', ...GENRES] },
  { key: 'format', title: 'Movie format', options: ['All Formats', '2D', '3D', 'IMAX', '4DX'] },
  { key: 'showtime', title: 'Showtimes', options: ['Morning', 'Afternoon', 'Evening', 'Night'], multi: true },
];

const SPORT_CATEGORIES = ['Cricket', 'Football', 'Badminton', 'Basketball', 'Tennis', 'Running', 'Fitness', 'Adventure'];

export const SPORT_LIST = Array.from({ length: 6 }, (_, i) => ({
  id: `sp-${i}`,
  slug: 'the-baseline-padel',
  name: 'Charming Art Gallery',
  location: 'Lajpat Nagar, Delhi',
  sports: ['Cricket', 'Football', 'Badminton'],
  category: SPORT_CATEGORIES[i % SPORT_CATEGORIES.length],
  price: [450, 650, 900, 1200, 300, 800][i],
  image: '/images/events/turf.webp',
}));

export const SPORT_FILTERS = [
  { key: 'category', title: 'Sports categories', options: ['All Sports', ...SPORT_CATEGORIES] },
  { key: 'price', title: 'Price range', options: ['Any price', 'Under ₹500', '₹500–₹1,000', '₹1,000+'] },
  { key: 'date', title: 'Date', options: ['Any date & time', 'Today', 'This weekend', 'This week'] },
  { key: 'type', title: 'Experience type', options: ['Live matches', 'Play yourself', 'Tournaments', 'Training & classes', 'Outdoor activities'], multi: true },
];

const EXP_CATEGORIES = ['Theater', 'Activities', 'Workshops', 'Exhibitions'];

export const EXPERIENCE_LIST = Array.from({ length: 6 }, (_, i) => ({
  id: `ex-${i}`,
  title: 'Pottery Workshop',
  tags: ['Arts & Crafts', 'Hands-on activity'],
  venue: 'Creative Studio, Surat',
  category: EXP_CATEGORIES[i % EXP_CATEGORIES.length],
  price: [450, 650, 900, 1200, 300, 800][i],
  image: '/images/events/pottery.webp',
}));

export const EXPERIENCE_FILTERS = [
  { key: 'category', title: 'Experience categories', options: ['All Experiences', ...EXP_CATEGORIES] },
  { key: 'category2', title: 'Experience categories', options: ['All Experiences', ...EXP_CATEGORIES], linked: 'category' },
  { key: 'price', title: 'Price range', options: ['Any price', 'Under ₹500', '₹500–₹1,000', '₹1,000+'] },
  { key: 'date', title: 'Date', options: ['Any date & time', 'Today', 'This weekend', 'This week'] },
];

/* ------------------------------ Event detail ------------------------------ */

export const THINGS_TO_KNOW = [
  { icon: 'CalendarCheck', title: 'Entry & booking', text: 'Digital ticket, entry requirements and booking confirmation.' },
  { icon: 'CalendarX', title: 'Cancellation policy', text: 'Refund eligibility, cancellation rules and event postponements.' },
  { icon: 'ListChecks', title: 'Event rules', text: 'Age limits, ID requirements, re-entry and prohibited items.' },
  { icon: 'ShieldCheck', title: 'Safety & accessibility', text: 'Venue accessibility, safety guidelines and special assistance.' },
  { icon: 'Headset', title: 'Customer support', text: 'Get help with tickets, payments or event-related questions.' },
  { icon: 'MapPin', title: 'Venue information', text: 'Location, directions, parking and arrival guidance.' },
];

/* ------------------------------ Booking ------------------------------ */

export const BOOKING_EVENT = {
  slug: 'the-grand-musical-night',
  organizer: 'Maria Lopez',
  title: 'Tech Innovation Conf.',
  poster: '/images/hero/navratri.webp',
  dateLine: 'Friday, 16 October',
  address: 'A-2, Sector 38A, near The Great India Place Mall and Gardens Galleria Mall, Noida, Uttar Pradesh, India.',
};

export const BOOKING_DATES = [
  { day: '21', weekday: 'Wed', times: ['5 PM', '8 PM'] },
  { day: '24', weekday: 'Sat', times: ['6 PM', '9 PM'] },
  { day: '25', weekday: 'Fri', times: ['5 PM', '8 PM'] },
  { day: '28', weekday: 'Tue', times: ['7 PM'] },
  { day: '30', weekday: 'Sun', times: ['5 PM', '8 PM'] },
];

export const TICKET_TYPES = [
  { id: 't1', name: 'Early Bird | Single Entry', price: 799, soldOut: false, info: 'Valid for one person. Entry subject to ID check.' },
  { id: 't2', name: 'Early Bird | Single Entry', price: 799, soldOut: false, info: 'Valid for one person. Entry subject to ID check.' },
  { id: 't3', name: 'Early Bird | Single Entry', price: 799, soldOut: true, info: 'Currently unavailable.' },
];

export const OFFERS = [
  { code: 'UPI15', title: 'Get 15% OFF up to ₹2250', text: 'Pay via UPI to apply' },
  { code: 'FIRST100', title: '₹100 OFF on your first booking', text: 'Applicable on orders above ₹999' },
];

export const BANKS = {
  popular: [
    { name: 'Axis Bank', logo: '/images/payments/axis.png' },
    { name: 'HDFC Bank', logo: '/images/payments/hdfc.png' },
    { name: 'ICICI Bank', logo: '/images/payments/icici.png' },
    { name: 'State Bank of India', logo: '/images/payments/sbi.png' },
    { name: 'Kotak mahindra bank', logo: '/images/payments/kotak.png' },
  ],
  all: ['Apex Bank', 'Summit Bank', 'Pinnacle Bank', 'Vertex Bank', 'Zenith Bank', 'Crest Bank', 'Harbor Bank', 'Meridian Bank'].map((name) => ({
    name,
    logo: '/images/payments/axis.png',
  })),
};

export const FOOTER_COLUMNS = [
  { title: 'Explore', links: [['Events', '/events'], ['Sports', '/sports'], ['Offers', '/events'], ['Explore Experience', '/experiences'], ['Popular events', '/events'], ['Trending near you', '/']] },
  { title: 'Discover', links: [['Music & Concerts', '/events?category=Music'], ['Comedy', '/events?category=Comedy'], ['Workshops', '/events?category=Workshops'], ['Theatre & Shows', '/events?category=Theater'], ['Artists', '/'], ['Cities', '/']] },
  { title: 'For Organizers', links: [['List Your Event', '/about#get-started'], ['List Your Show', '/about#get-started'], ['Partner With Us', '/about#get-started'], ['One Stop Solution', '/about#get-started'], ['Organizer Login', '/about#get-started']] },
  { title: 'Help & Information', links: [['About Us', '/about'], ['Contact Us', '/contact-us'], ['FAQs', '/faq'], ['Blog', '/blog'], ['Support', '/contact-us']] },
];

export const LEGAL_LINKS = [
  ['Privacy Policy', '/privacy-policy'],
  ['Terms of Service', '/terms-of-service'],
  ['Refund Policy', '/refund-policy'],
  ['Organizer Terms', '/about'],
  ['Cookie Policy', '/about'],
  ['Turf Terms & Conditions', '/about'],
];

/* ------------------------------ Single sport (court booking) ------------------------------ */

export const SPORT_VENUES = [
  {
    slug: 'the-baseline-padel',
    title: 'The Baseline Padel',
    tags: ['Padel', 'Outdoor courts'],
    rating: 4.84,
    reviews: 289,
    area: 'Pal Gam, Surat, Gujarat 394510',
    hours: 'Open daily · 6:00 AM – 12:00 AM',
    address: 'The Baseline Padel Courts, Pal Gam, Surat, Gujarat, India',
    price: 1200,
    banner: '/images/events/turf.webp',
    thumb: '/images/events/turf.webp',
    description: [
      'Discover padel at The Baseline Padel in Surat. The venue offers two outdoor courts and one-hour booking sessions, making it easy to plan a game with friends.',
      'Pick a date, choose the one-hour slots that suit you and reserve a court in a few taps. Beginners are welcome, with a free briefing advertised for first-time players.',
    ],
    facilities: [
      { icon: 'Flag', text: '2 outdoor courts' },
      { icon: 'GraduationCap', text: 'Free beginner briefing advertised' },
      { icon: 'Clock', text: 'One-hour sessions' },
      { icon: 'Banknote', text: 'Pay at court, as published' },
    ],
  },
];

export const SPORT_SLOTS = ['3 - 4 PM', '4 - 5 PM', '5 - 6 PM', '6 - 7 PM', '7 - 8 PM'];

export const SPORT_COURTS = [
  { id: 'court-1', name: 'Court 1', info: 'Outdoor | Synthetic | 8 vs 8' },
  { id: 'court-2', name: 'Court 2', info: 'Outdoor | Synthetic | 8 vs 8' },
  { id: 'court-3', name: 'Court 3', info: 'Outdoor | Synthetic | 8 vs 8' },
];
