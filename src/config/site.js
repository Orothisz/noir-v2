import logo from '../assets/mainlogo.png';
import roman1 from '../assets/roman1.png';
import roman2 from '../assets/roman 2.png';
import roman3 from '../assets/roman3.png';

export const SITE = {
  name: 'Noir MUN',
  title: 'Noir MUN — Whispers Today, Echo Tomorrow',
  description:
    'Noir MUN is a premium Model UN conference in Faridabad with elite committees, strong training support, and real delegate outcomes.',
  canonical: 'https://noirmun.com',
  ogImage: '/android-chrome-512x512.png',
  themeColor: '#000026',
  dates: '31 October - 1 November, 2025',
  registerUrl: 'https://noirmun.com/register',
  whatsapp: 'https://wa.me/918595511056',
  logo,
  event: {
    name: 'Noir Model United Nations 2025',
    startDate: '2025-10-31T09:00:00+05:30',
    endDate: '2025-11-01T18:00:00+05:30',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { name: 'Faridabad, India' },
  },
};

export const COMMITTEES = [
  'United Nations General Assembly (UNGA)',
  'United Nations Commission on the Status of Women (UNCSW)',
  'All India Political Parties Meet (AIPPM)',
  'Indian Premier League (IPL)',
  'International Press (IP)',
  'YouTube All Stars',
];

export const ROMAN_IMAGES = [roman1, roman2, roman3];
