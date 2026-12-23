export interface VeinPoint {
  x: number;
  y: number;
}

export interface LeafVeinConfig {
  id: 'electronics' | 'fintech' | 'pms' | 'ev' | 'corporate-it';
  label: string;
  shortLabel: string;
  sectionId: string;
  side: 'left' | 'right';
  labelOffset: { dx: number; dy: number };
  points: VeinPoint[];
  indexLabel: string;
}

export const LEAF_VIEWBOX = { width: 896, height: 1200 } as const;

export const ASSETS = {
  logoEmblem: '/src/assets/images/gleaf_logo_emblem.png',
  wordmarkNavy: '/src/assets/images/gleaf_wordmark_navy.png',
  wordmarkIvory: '/src/assets/images/gleaf_wordmark_ivory.png',
  heroLeaf: '/src/assets/images/gleaf_hero_leaf.png',
  aboutImage: '/src/assets/images/section_about_1798011933239.jpg',
  electronicsImage: '/src/assets/images/section_electronics_1798011930489.jpg',
  fintechImage: '/src/assets/images/section_fintech_1798011932020.jpg',
  pmsImage: '/src/assets/images/section_pms_1798011931046.jpg',
  evImage: '/src/assets/images/section_ev_1798011932876.jpg',
  corporateItImage: '/src/assets/images/section_corporate_it_1798011932601.jpg',
} as const;

/**
 * Pixel-verified coordinates along five primary side veins of gleaf_hero_leaf.png
 * in native 896x1200 image space. Edit live by opening the page with ?edit=1.
 */
export const DEFAULT_LEAF_VEINS: LeafVeinConfig[] = [
  {
    id: 'electronics',
    label: 'Electronics',
    shortLabel: 'Electronics',
    sectionId: 'electronics',
    side: 'right',
    labelOffset: { dx: 18, dy: -8 },
    indexLabel: '01',
    points: [
      { x: 448, y: 503 },
      { x: 509, y: 433 },
      { x: 537, y: 393 },
      { x: 565, y: 345 },
      { x: 593, y: 319 },
      { x: 621, y: 282 },
    ],
  },
  {
    id: 'fintech',
    label: 'Fintech',
    shortLabel: 'Fintech',
    sectionId: 'fintech',
    side: 'left',
    labelOffset: { dx: -18, dy: -8 },
    indexLabel: '02',
    points: [
      { x: 446, y: 617 },
      { x: 386, y: 553 },
      { x: 344, y: 505 },
      { x: 316, y: 461 },
      { x: 274, y: 385 },
      { x: 246, y: 345 },
    ],
  },
  {
    id: 'pms',
    label: 'PMS',
    shortLabel: 'PMS',
    sectionId: 'pms',
    side: 'right',
    labelOffset: { dx: 18, dy: 0 },
    indexLabel: '03',
    points: [
      { x: 448, y: 719 },
      { x: 523, y: 656 },
      { x: 565, y: 615 },
      { x: 621, y: 548 },
      { x: 663, y: 492 },
      { x: 705, y: 455 },
    ],
  },
  {
    id: 'ev',
    label: 'EV',
    shortLabel: 'EV',
    sectionId: 'ev',
    side: 'left',
    labelOffset: { dx: -18, dy: 4 },
    indexLabel: '04',
    points: [
      { x: 446, y: 798 },
      { x: 358, y: 728 },
      { x: 316, y: 691 },
      { x: 260, y: 636 },
      { x: 218, y: 588 },
      { x: 162, y: 531 },
    ],
  },
  {
    id: 'corporate-it',
    label: 'Corporate IT',
    shortLabel: 'Corporate IT',
    sectionId: 'corporate-it',
    side: 'right',
    labelOffset: { dx: 18, dy: 6 },
    indexLabel: '05',
    points: [
      { x: 448, y: 871 },
      { x: 537, y: 809 },
      { x: 593, y: 772 },
      { x: 635, y: 742 },
      { x: 691, y: 685 },
      { x: 747, y: 600 },
    ],
  },
];

export interface FooterInfoItem {
  id: 'news' | 'partners' | 'support' | 'privacy' | 'terms';
  label: string;
  title: string;
  body: string[];
}

export const FOOTER_INFO_ITEMS: Record<FooterInfoItem['id'], FooterInfoItem> = {
  news: {
    id: 'news',
    label: 'News',
    title: 'News & Announcements',
    body: [
      'Official updates from Gleaf Enterprises across electronics, fintech, portfolio management services, electric vehicles, and corporate IT services will be published here.',
      'No announcements are currently loaded in this edition of the site.',
    ],
  },
  partners: {
    id: 'partners',
    label: 'Partners',
    title: 'Partner Network',
    body: [
      'Gleaf Enterprises collaborates through integrated supply, training, and operational support frameworks across its business divisions.',
      'To explore a partnership discussion, use the inquiry form in the Contact section.',
    ],
  },
  support: {
    id: 'support',
    label: 'Support',
    title: 'Support',
    body: [
      'Direct support channels are not yet connected to this website. Please note that the contact form currently runs without a live backend service.',
    ],
  },
  privacy: {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    body: [
      'This website does not transmit or store contact form submissions on an external server because no backend service is currently connected.',
      'The formal Privacy Policy document for Gleaf Enterprises should be published prior to enabling live data collection.',
    ],
  },
  terms: {
    id: 'terms',
    label: 'Terms of Service',
    title: 'Terms of Service',
    body: [
      'All content presented on this website is informational in nature. Regarding Portfolio Management Services: Investments are subject to market risks. Returns are not guaranteed.',
      'The formal Terms of Service document for Gleaf Enterprises should be reviewed and published prior to commercial launch.',
    ],
  },
};

export const EV_SEGMENTS = [
  {
    id: 'cars',
    index: '01',
    title: 'Electric Cars',
    summary:
      'Passenger electric mobility built around clean electric drivetrains, intelligent cabin systems, and dependable everyday range.',
  },
  {
    id: 'scooters',
    index: '02',
    title: 'Electric Scooters',
    summary:
      'Agile two-wheel electric transport engineered for quiet urban commuting, practical charging cycles, and accessible ownership.',
  },
  {
    id: 'charging',
    index: '03',
    title: 'Charging Infrastructure',
    summary:
      'Reliable electric charging ecosystems linking residential hubs, commercial fleets, and modern transit corridors.',
  },
] as const;

export const INTEREST_OPTIONS = [
  'Electronics Franchisee',
  'Electronics Products',
  'Fintech Solutions',
  'PMS',
  'EV Vehicle Segments',
  'Corporate IT Services',
  'General Inquiry',
] as const;

export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
}
