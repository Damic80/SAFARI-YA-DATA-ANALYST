import { SecretariatMeta, LeaderUser, SystemConfig } from './types';

export const SECRETARIATS: SecretariatMeta[] = [
  { id: 'og', name: 'OFISI YA GAVANA', short: 'Ofisi ya Gavana', hue: 222 },
  { id: 'elimu', name: 'SEKRETARIETI YA ELIMU NA UVUMBUZI', short: 'Elimu na Uvumbuzi', hue: 272 },
  { id: 'fedha', name: 'SEKRETARIETI YA FEDHA NA MIKOPO', short: 'Fedha na Mikopo', hue: 150 },
  { id: 'afya', name: 'SEKRETARIETI YA AFYA, CHAKULA, JINSIA NA WATU WENYE MAHITAJI MAALUMU', short: 'Afya, Chakula, Jinsia na Mahitaji Maalumu', hue: 352 },
  { id: 'ulinzi', name: 'SEKRETARIETI YA ULINZI NA USAFIRISHAJI', short: 'Ulinzi na Usafirishaji', hue: 48 },
  { id: 'makazi', name: 'SEKRETARIETI YA MAKAZI, MIUNDOMBINU, MAJI, UMEME NA MAZINGIRA', short: 'Makazi, Miundombinu, Maji, Umeme na Mazingira', hue: 188 },
  { id: 'michezo', name: 'SEKRETARIETI YA MICHEZO, HABARI NA MAWASILIANO', short: 'Michezo, Habari na Mawasiliano', hue: 24 },
  { id: 'katiba', name: 'SEKRETARIETI YA KATIBA, SHERIA NA UTAWALA BORA', short: 'Katiba, Sheria na Utawala Bora', hue: 318 },
];

export const SECRETARIAT_MAP: Record<string, SecretariatMeta> = Object.fromEntries(
  SECRETARIATS.map((s) => [s.id, s])
);

export const DEFAULT_LEADERS: LeaderUser[] = [
  {
    id: 'og3',
    username: 'michael',
    name: 'Michael Fabian Jibulika',
    title: 'Katibu Mkuu Mtendaji',
    office: 'og',
    phones: ['0774303194'],
    rank: 3,
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
    email: 'udoso@udom.ac.tz',
  },
  {
    id: 'og1',
    username: 'paul',
    name: 'Paul Elias Mashini',
    title: 'Gavana',
    office: 'og',
    phones: ['0653312677'],
    rank: 1,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'og2',
    username: 'judemarry',
    name: 'Judemarry Methodius',
    title: 'Naibu Gavana',
    office: 'og',
    phones: ['0624045951'],
    rank: 2,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'el1',
    username: 'sabato',
    name: 'Sabato S. Magendo',
    title: 'Katibu',
    office: 'elimu',
    phones: ['0743339820'],
    rank: 1,
    role: 'leader',
    partner: 'Dalin D. Mabuyu (Naibu Katibu)',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'el2',
    username: 'dalin',
    name: 'Dalin D. Mabuyu',
    title: 'Naibu Katibu',
    office: 'elimu',
    phones: ['0716682675'],
    rank: 2,
    role: 'leader',
    partner: 'Sabato S. Magendo (Katibu)',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'fe1',
    username: 'neema',
    name: 'Neema R. Katoto',
    title: 'Katibu',
    office: 'fedha',
    phones: ['0758881071'],
    rank: 1,
    role: 'leader',
    partner: 'Japhet L. Lukas (Naibu Katibu)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'fe2',
    username: 'japhet',
    name: 'Japhet L. Lukas',
    title: 'Naibu Katibu',
    office: 'fedha',
    phones: ['0760567950'],
    rank: 2,
    role: 'leader',
    partner: 'Neema R. Katoto (Katibu)',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'af1',
    username: 'robert',
    name: 'Robert C. Masule',
    title: 'Katibu',
    office: 'afya',
    phones: ['0756466729'],
    rank: 1,
    role: 'leader',
    partner: 'Isabela P. Kalalika (Naibu Katibu)',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'af2',
    username: 'isabela',
    name: 'Isabela P. Kalalika',
    title: 'Naibu Katibu',
    office: 'afya',
    phones: ['0760921329'],
    rank: 2,
    role: 'leader',
    partner: 'Robert C. Masule (Katibu)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'ul1',
    username: 'razack',
    name: 'Razack B. Nkondi',
    title: 'Katibu',
    office: 'ulinzi',
    phones: ['0695503301'],
    rank: 1,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'ma1',
    username: 'pasicali',
    name: 'Pasicali E. Alex',
    title: 'Katibu',
    office: 'makazi',
    phones: ['0793219724', '0765289724'],
    rank: 1,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'mi1',
    username: 'bathromeo',
    name: 'Bathromeo W. Kanyungu',
    title: 'Katibu',
    office: 'michezo',
    phones: ['0610754022'],
    rank: 1,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
  {
    id: 'ka1',
    username: 'muzna',
    name: 'Muzna H. Shomary',
    title: 'Katibu',
    office: 'katiba',
    phones: ['0746289746'],
    rank: 1,
    role: 'leader',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    isSetup: false,
  },
];

export const DEFAULT_CONFIG: SystemConfig = {
  lines: [
    'CHUO KIKUU CHA DODOMA',
    'NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)',
    'SERIKALI YA WANAFUNZI (UDOSO)',
  ],
  contact: 'S.L.P 259, DODOMA | Simu: +255774303194 | Barua Pepe: udoso@udom.ac.tz',
  year: '2026/2027',
  groups: [
    { id: 'y1', name: 'Mwaka wa Kwanza (Year 1)', link: 'https://chat.whatsapp.com/' },
    { id: 'y2', name: 'Mwaka wa Pili (Year 2)', link: 'https://chat.whatsapp.com/' },
    { id: 'y3', name: 'Mwaka wa Tatu (Year 3)', link: 'https://chat.whatsapp.com/' },
  ],
};

export const SECURITY_QUESTIONS_LIST = [
  '1. Jina la shule yako ya msingi uliyosoma?',
  '2. Jina la shule yako ya sekondari (O-Level) uliyosoma?',
  '3. Mji, wilaya au kijiji ulichozaliwa?',
  '4. Jina la kwanza la mama yako mzazi?',
  '5. Chakula unachokipenda zaidi maishani?',
  '6. Kiongozi au mtu unayemkubali zaidi (Role Model)?',
  '7. Rangi unayoipenda zaidi?',
  '8. Jina la rafiki yako wa karibu utotoni?',
  '9. Mwaka uliomaliza kidato cha nne?',
  '10. Somo ulilolipenda zaidi shuleni?',
];

export const HATUA_SUGGESTIONS = [
  'Kwa taarifa',
  'Zoezi limekamilika',
  'Utekelezaji unaendelea',
  'Kikao kimekamilika',
  'Tangazo limetolewa',
  'Imewasilishwa',
  'Ufuatiliaji unaendelea',
  'Shughuli zinaendelea',
];

export const MONTH_NAMES_SW = [
  'Januari',
  'Februari',
  'Machi',
  'Aprili',
  'Mei',
  'Juni',
  'Julai',
  'Agosti',
  'Septemba',
  'Oktoba',
  'Novemba',
  'Desemba',
];

export const SW_MONTHS = MONTH_NAMES_SW;

// Default SVG Logos so document generation works offline seamlessly
export const DEFAULT_LOGOS = {
  udom: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <circle cx="50" cy="50" r="46" fill="%230284c7" stroke="%23fbbf24" stroke-width="4"/>
    <path d="M50 16 L22 32 L50 48 L78 32 Z" fill="%23fbbf24"/>
    <path d="M30 40 L30 65 Q50 78 70 65 L70 40 L50 52 Z" fill="%23ffffff"/>
    <circle cx="50" cy="55" r="8" fill="%23d97706"/>
    <text x="50" y="92" font-size="10" font-family="Arial, sans-serif" font-weight="bold" fill="%23ffffff" text-anchor="middle">UDOM</text>
  </svg>`,
  udoso: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <circle cx="50" cy="50" r="46" fill="%231e3a8a" stroke="%23d97706" stroke-width="4"/>
    <circle cx="50" cy="50" r="38" fill="%23ffffff"/>
    <path d="M50 20 L60 40 L82 40 L64 54 L71 75 L50 62 L29 75 L36 54 L18 40 L40 40 Z" fill="%23d97706"/>
    <circle cx="50" cy="50" r="16" fill="%231e3a8a"/>
    <text x="50" y="55" font-size="11" font-family="Arial, sans-serif" font-weight="bold" fill="%23ffffff" text-anchor="middle">CNMS</text>
    <text x="50" y="92" font-size="9" font-family="Arial, sans-serif" font-weight="bold" fill="%23fbbf24" text-anchor="middle">UDOSO</text>
  </svg>`,
};
