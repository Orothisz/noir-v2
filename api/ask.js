export const config = { runtime: 'edge' };

const KB = {
  dates: process.env.DATES_TEXT || '31 October - 1 November, 2025',
  fee: process.env.FEE_TEXT || '₹2300',
  venue: process.env.VENUE_TEXT || 'Venue is TBA—drop soon.',
  register: process.env.REGISTER_URL || 'https://noirmun.com/register',
};

const withCors = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
});

function localAnswer(q) {
  const s = (q || '').toLowerCase();
  if (/date|when|oct/.test(s)) return `Dates: ${KB.dates}`;
  if (/fee|price|cost/.test(s)) return `Delegate fee: ${KB.fee}`;
  if (/venue|where/.test(s)) return KB.venue;
  if (/register|apply|sign.?up/.test(s)) return `Register: ${KB.register}`;
  if (/committee|agenda/.test(s)) return 'Committees: UNGA, UNCSW, AIPPM, YouTube All Stars, IPL, IP.';
  return null;
}

async function askDeepseek(question) {
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return null;
  const r = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      messages: [
        { role: 'system', content: 'You are WILT+, Noir MUN assistant. Be concise, useful, and on-brand.' },
        { role: 'user', content: question },
      ],
      temperature: 0.35,
      max_tokens: 400,
    }),
  });
  if (!r.ok) return null;
  const j = await r.json().catch(() => ({}));
  return j?.choices?.[0]?.message?.content?.trim() || null;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
  if (req.method !== 'POST') return withCors({ error: 'Use POST' }, 405);

  let body = {};
  try { body = await req.json(); } catch {}

  const question = body?.messages?.slice(-1)?.[0]?.content || body?.question || '';
  if (!question.trim()) return withCors({ error: 'Missing question' }, 400);

  const fast = localAnswer(question);
  if (fast) return withCors({ answer: fast, sources: [] });

  try {
    const ai = await askDeepseek(question);
    if (ai) return withCors({ answer: ai, sources: [] });
  } catch {}

  return withCors({ answer: 'I could not confidently answer that. Ask about dates, fee, venue, committees, or registration.', sources: [] });
}
