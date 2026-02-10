import { SITE } from '../config/site';

const FALLBACK = {
  heroTitle: SITE.title,
  heroSubtitle: SITE.description,
  announcement: '',
  registerUrl: SITE.registerUrl,
  whatsapp: SITE.whatsapp,
  theme: { accent: '#d6c089', background: '#050516' },
  images: { heroBackdrop: '', venue: '' },
  assistanceIntro: 'Full prep stack: AI chat + rubric + committee briefs.',
  footerText: `© ${new Date().getFullYear()} Noir MUN`,
  highlights: ['Premium committee design', 'Real delegate prep support', 'Outcome-focused judging'],
  sponsors: [],
};

export async function getSiteContent() {
  try {
    const r = await fetch('/api/site-content');
    const j = await r.json();
    if (!r.ok || !j?.ok) throw new Error(j?.error || 'Failed content load');
    return { ...FALLBACK, ...(j.data || {}) };
  } catch {
    return FALLBACK;
  }
}

export { FALLBACK as fallbackContent };
