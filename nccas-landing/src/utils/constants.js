export const BRAND_COLORS = {
  primary: '#C8102E',      // Red
  secondary: '#002868',    // Navy
  accent: '#FFD700',       // Gold
  white: '#FFFFFF',
  grayLight: '#F5F5F5',
  grayMedium: '#CCCCCC',
  grayDark: '#333333',
};

export const ORG_INFO = {
  name: 'North Carolina Chinese American Society',
  nameChinese: '北卡华人大联盟',
  abbreviation: 'NCCAS',
  tagline: 'Building Community Through Cultural Connections',
  email: 'info.nccas@gmail.com',
  address: '113 Brookbank Hill Pl, Cary, NC 27519',
  ein: '41-2848915',
  mission: 'NCCAS is dedicated to promoting Chinese culture, fostering community connections, and supporting the Chinese American community in North Carolina.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

// Hash-routed pages (see src/utils/useHashRoute.js)
export const PICKLEBALL_2026_PATH = '/events/pickleball-2026';
export const SPRING_CARNIVAL_2026_PATH = '/events/spring-carnival-2026';
export const NEW_YEAR_GALA_2026_PATH = '/events/new-year-gala-2026';

// Start and end times drive the hero countdown (Eastern time)
export const NEW_YEAR_GALA_2027 = {
  start: '2027-01-17T14:30:00-05:00',
  end: '2027-01-17T17:30:00-05:00',
};
export const NEW_YEAR_GALA_2027_TICKETS_URL = 'https://nccas2027.eventbrite.com';

// Events ▸ Upcoming Events submenu — `id` is the event card's element id in Events.jsx,
// labels live in i18n under nav.upcomingEventItems[key]. The group is hidden when empty.
export const UPCOMING_EVENTS = [
  { key: 'newYearGala2027', id: 'new-year-gala-2027' },
];

// Events ▸ Past Events submenu — labels live in i18n under nav.pastEventPages[key]
export const PAST_EVENT_PAGES = [
  { key: 'pickleball2026', path: PICKLEBALL_2026_PATH },
  { key: 'springCarnival2026', path: SPRING_CARNIVAL_2026_PATH },
  { key: 'newYearGala2026', path: NEW_YEAR_GALA_2026_PATH },
];

// Email link with a pre-filled subject
export const mailtoLink = (subject) =>
  `mailto:${ORG_INFO.email}?subject=${encodeURIComponent(subject)}`;

export const SOCIAL_LINKS = {
  facebook: '#',
  wechat: '#',
  email: 'info.nccas@gmail.com',
};
