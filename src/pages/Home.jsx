import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMMITTEES, ROMAN_IMAGES, SITE } from '../config/site';

const quickReply = (q) => {
  const s = q.toLowerCase();
  if (/date|when|oct/.test(s)) return `Noir MUN dates: ${SITE.dates}.`;
  if (/fee|price|cost/.test(s)) return 'Delegate fee: ₹2300.';
  if (/venue|where|location/.test(s)) return 'Venue is TBA—drop soon.';
  if (/register|sign.?up|apply/.test(s)) return `Register here: ${SITE.registerUrl}`;
  if (/committee|agenda/.test(s)) return `Committees: ${COMMITTEES.map((c) => c.name).join(', ')}. Open Assistance for full briefs.`;
  return 'Ask about dates, fee, venue, committees, or registration.';
};

export default function Home() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Ave! I’m WILT Mini — ask dates, fee, venue, committees, or registration.' }]);

  const committeeNames = useMemo(() => COMMITTEES.map((c) => c.name), []);

  const send = (e) => {
    e?.preventDefault();
    const q = input.trim();
    if (!q) return;
    const next = [...messages, { from: 'you', text: q }, { from: 'bot', text: quickReply(q) }];
    setMessages(next);
    setInput('');
  };

  return (
    <section className='container'>
      <h1>{SITE.title}</h1>
      <p>{SITE.description}</p>
      <div className='cta'>
        <a href={SITE.registerUrl} className='btn'>Register Now</a>
        <Link to='/assistance' className='btn ghost'>Open Assistance</Link>
        <button className='btn ghost' onClick={() => setOpen(true)}>Talk to us</button>
      </div>

      <h2>Committees</h2>
      <ul>{committeeNames.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className='roman-grid'>{ROMAN_IMAGES.map((img, i) => <img loading='lazy' decoding='async' src={img} key={i} alt='' />)}</div>

      {open && (
        <div className='chat-pop'>
          <div className='chat-head'><strong>Talk to us (WILT Mini)</strong><button onClick={() => setOpen(false)}>×</button></div>
          <div className='chat-body'>
            {messages.map((m, i) => <div className={`msg ${m.from}`} key={i}>{m.text}</div>)}
          </div>
          <form onSubmit={send} className='chat-input'>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder='Ask anything… dates, fee, venue, committees' />
            <button className='btn'>Send</button>
          </form>
        </div>
      )}
    </section>
  );
}
