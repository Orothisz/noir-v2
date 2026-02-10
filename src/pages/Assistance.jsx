import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { askAssistant } from '../lib/api';
import { COMMITTEES, RUBRIC_BLOCKS, SITE } from '../config/site';
import { getSiteContent } from '../lib/content';

function localAssistantReply(q) {
  const s = (q || '').toLowerCase();
  if (/date|when|oct/.test(s)) return `Noir MUN dates: ${SITE.dates}.`;
  if (/fee|price|cost/.test(s)) return 'Delegate fee: ₹2300.';
  if (/venue|where/.test(s)) return 'Venue is TBA—drop soon.';
  if (/register|apply|sign.?up/.test(s)) return `Register here: ${SITE.registerUrl}`;
  if (/committee|agenda/.test(s)) return `Committees: ${COMMITTEES.map((c) => c.name).join(', ')}`;
  return 'I can help with dates, fees, registration, committee strategy, and prep plans. Try a more specific question.';
}

function ChatTab() {
  const [messages, setMessages] = useState([{ from: 'bot', text: 'I’m WILT+ assistant. Ask me strategy, committee fit, or prep plan.' }]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    const userText = text.trim();
    setText('');
    setMessages((m) => [...m, { from: 'you', text: userText }]);
    setLoading(true);
    try {
      const r = await askAssistant({ messages: [{ role: 'user', content: userText }] });
      setMessages((m) => [...m, { from: 'bot', text: r.answer || 'No response.' }]);
    } catch (e2) {
      setMessages((m) => [...m, { from: 'bot', text: `${e2.message} Using fallback assistant: ${localAssistantReply(userText)}` }]);
    } finally { setLoading(false); }
  };

  return <><div className='chat-wall'>{messages.map((m, i) => <div key={i} className={`msg ${m.from}`}>{m.text}</div>)}</div><form onSubmit={send} className='chat-input'><input value={text} onChange={(e) => setText(e.target.value)} placeholder='Ask WILT+…' /><button className='btn' disabled={loading}>{loading ? 'Thinking...' : 'Send'}</button></form></>;
}

function RubricTab() { return <div className='cards'>{RUBRIC_BLOCKS.map((r) => <article key={r.label} className='card'><h3>{r.label} ({r.weight}%)</h3><ul>{r.tips.map((t) => <li key={t}>{t}</li>)}</ul></article>)}</div>; }
function CommitteeTab() { return <div className='cards'>{COMMITTEES.map((c) => <article key={c.name} className='card'><h3>{c.name}</h3><p><strong>Agenda:</strong> {c.agenda}</p><p>{c.brief.overview}</p><ul>{c.brief.objectives.map((o) => <li key={o}>{o}</li>)}</ul></article>)}</div>; }

export default function Assistance() {
  const [tab, setTab] = useState('chat');
  const [intro, setIntro] = useState('');
  useEffect(() => { getSiteContent().then((c) => setIntro(c.assistanceIntro || '')); }, []);

  return (
    <section className='container'>
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>Assistance</motion.h1>
      <p>{intro || 'Full prep stack: AI chat + rubric guidance + committee briefs.'}</p>
      <div className='tabs'>
        <button className={tab === 'chat' ? 'active' : ''} onClick={() => setTab('chat')}>Chat</button>
        <button className={tab === 'rubric' ? 'active' : ''} onClick={() => setTab('rubric')}>Rubric</button>
        <button className={tab === 'committee' ? 'active' : ''} onClick={() => setTab('committee')}>Committees</button>
      </div>
      {tab === 'chat' && <ChatTab />}
      {tab === 'rubric' && <RubricTab />}
      {tab === 'committee' && <CommitteeTab />}
    </section>
  );
}
