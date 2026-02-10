import logo from '../assets/mainlogo.png';
import roman1 from '../assets/roman1.png';
import roman2 from '../assets/roman 2.png';
import roman3 from '../assets/roman3.png';

export const SITE = {
  name: 'Noir MUN',
  title: 'Noir MUN — Whispers Today, Echo Tomorrow',
  description: 'Noir MUN is a premium Model UN conference in Faridabad with elite committees, strong training support, and real delegate outcomes.',
  canonical: 'https://noirmun.com',
  ogImage: '/android-chrome-512x512.png',
  themeColor: '#000026',
  dates: '31 October - 1 November, 2025',
  registerUrl: 'https://noirmun.com/register',
  whatsapp: 'https://wa.me/918595511056',
  logo,
};

export const COMMITTEES = [
  {
    name: 'United Nations General Assembly (UNGA)',
    agenda: 'Reassessing sovereign immunity and accountability for grave international crimes',
    brief: {
      overview: 'Plenary GA diplomacy with legal depth.',
      objectives: ['Map immunity boundaries', 'Design prosecution cooperation', 'Propose implementable clauses'],
      resources: ['ICJ Arrest Warrant case', 'UNGA accountability precedents'],
    },
  },
  {
    name: 'United Nations Commission on the Status of Women (UNCSW)',
    agenda: 'Rehabilitation and reintegration of women affected by extremist armed groups',
    brief: {
      overview: 'Policy-heavy survivor-centric forum.',
      objectives: ['Safe reintegration plans', 'Anti-stigma guardrails', 'Protection for children born in conflict'],
      resources: ['UN Women framework', 'DDR standards'],
    },
  },
  {
    name: 'All India Political Parties Meet (AIPPM)',
    agenda: 'Reviewing Waqf Act: land, faith, and minority-rights limits',
    brief: {
      overview: 'Fast, political, constitutional debate.',
      objectives: ['Balance rights and governance', 'Design transparent oversight', 'Draft amendment clauses'],
      resources: ['Parliamentary committee notes', 'Law Commission references'],
    },
  },
  {
    name: 'YouTube All Stars',
    agenda: 'Classified crisis simulation',
    brief: {
      overview: 'Crisis-lite creator diplomacy and PR.',
      objectives: ['Rapid response strategy', 'Brand safety protections', 'Creator policy pact'],
      resources: ['Platform policy extracts', 'Ad safety standards'],
    },
  },
  {
    name: 'Indian Premier League (IPL)',
    agenda: 'Mega Auction (Double Delegation)',
    brief: {
      overview: 'Sports economics and negotiation war-room.',
      objectives: ['Auction math strategy', 'Long-term franchise balancing', 'Fan & sponsorship trade-offs'],
      resources: ['Historic auction patterns', 'Mock cap sheet'],
    },
  },
  {
    name: 'International Press (IP)',
    agenda: 'Coverage through photography, journalism, caricature',
    brief: {
      overview: 'Real-time newsroom simulation.',
      objectives: ['Balanced reporting', 'Ethical visual documentation', 'Fast fact-check pipeline'],
      resources: ['Newsroom style guides', 'Photojournalism ethics'],
    },
  },
];

export const RUBRIC_BLOCKS = [
  { label: 'Substance', weight: 35, tips: ['2 stats + 1 source minimum', 'Problem → mechanism → impact'] },
  { label: 'Diplomacy', weight: 25, tips: ['Build blocs early', 'Counter without hostility'] },
  { label: 'Procedure', weight: 20, tips: ['Use motions with purpose', 'Keep interventions concise'] },
  { label: 'Drafting & Delivery', weight: 20, tips: ['Draft operative clauses fast', 'Clear speaking structure'] },
];

export const ROMAN_IMAGES = [roman1, roman2, roman3];

export const SPONSORS = [
  { tier: 'Title Partner', name: 'Noir Education Collective' },
  { tier: 'Powered By', name: 'WILT+ Delegate Assistance' },
  { tier: 'Media Partner', name: 'Campus Chronicle' },
  { tier: 'Hospitality Partner', name: 'Urban Stayworks' },
  { tier: 'Knowledge Partner', name: 'Policy Lab India' },
  { tier: 'Youth Partner', name: 'Debate Circuit Network' },
];
