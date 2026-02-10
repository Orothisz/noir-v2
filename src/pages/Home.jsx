import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { COMMITTEES, ROMAN_IMAGES, SITE, SPONSORS } from '../config/site';
import { getSiteContent } from '../lib/content';
import { sendInquiry } from '../lib/api';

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
  const [content, setContent] = useState(null);
  const [talkForm, setTalkForm] = useState({ name: '', email: '', message: '' });
  const [talkStatus, setTalkStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => { getSiteContent().then(setContent); }, []);
  const committeeNames = useMemo(() => COMMITTEES.map((c) => c.name), []);
  const sponsorList = (content?.sponsors?.length ? content.sponsors : SPONSORS);
  const highlights = (content?.highlights?.length ? content.highlights : ['Premium committee design', 'Real delegate prep support', 'Outcome-focused judging']);

  const send = (e) => {
    e?.preventDefault();
    const q = input.trim();
    if (!q) return;
    const next = [...messages, { from: 'you', text: q }, { from: 'bot', text: quickReply(q) }];
    setMessages(next);
    setInput('');
  };

  const submitTalkForm = async (e) => {
    e.preventDefault();
    if (!talkForm.name.trim() || !talkForm.email.trim() || talkForm.message.trim().length < 10) {
      setTalkStatus({ type: 'error', message: 'Please fill name, valid email, and a message of at least 10 characters.' });
      return;
    }
    setTalkStatus({ type: 'loading', message: 'Sending your message…' });
    try {
      await sendInquiry(talkForm);
      setTalkStatus({ type: 'success', message: 'Message sent. Team Noir will reach out soon.' });
      setTalkForm({ name: '', email: '', message: '' });
    } catch (e2) {
      setTalkStatus({ type: 'error', message: e2.message });
    }
  };

  return (
    <section className='container'>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className='hero'>
        {content?.images?.heroBackdrop && <img className='hero-bg' src={content.images.heroBackdrop} alt='' loading='lazy' decoding='async' />}
        <h1>{content?.heroTitle || SITE.title}</h1>
        <p>{content?.heroSubtitle || SITE.description}</p>
        {!!content?.announcement && <p className='announce'>{content.announcement}</p>}
      </motion.div>

      <div className='cta'>
        <a href={content?.registerUrl || SITE.registerUrl} className='btn'>Register Now</a>
        <Link to='/assistance' className='btn ghost'>Open Assistance</Link>
        <button className='btn ghost' onClick={() => setOpen(true)}>Talk to us</button>
      </div>

      <h2>Why Noir</h2>
      <ul>
        {highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>

      <h2>Committees</h2>
      <motion.ul initial='hidden' whileInView='show' viewport={{ once: true }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}>
        {committeeNames.map((c) => <motion.li key={c} variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}>{c}</motion.li>)}
      </motion.ul>
      <div className='roman-grid'>{ROMAN_IMAGES.map((img, i) => <motion.img whileHover={{ y: -4, scale: 1.01 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }} loading='lazy' decoding='async' src={img} key={i} alt='' />)}</div>

      <h2>Partners & Sponsors</h2>
      <div className='sponsor-grid'>
        {sponsorList.map((s) => (
          <article key={s.name} className='sponsor-card'>
            <p>{s.tier}</p>
            <h3>{s.name}</h3>
          </article>
        ))}
      </div>

      {open && (
        <motion.div className='chat-pop' initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className='chat-head'><strong>Talk to us (WILT Mini)</strong><button onClick={() => setOpen(false)}>×</button></div>
          <div className='chat-body'>
            {messages.map((m, i) => <div className={`msg ${m.from}`} key={i}>{m.text}</div>)}
          </div>
          <form onSubmit={send} className='chat-input'>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder='Ask anything… dates, fee, venue, committees' />
            <button className='btn'>Send</button>
          </form>
          <form onSubmit={submitTalkForm} className='form talk-form'>
            <input placeholder='Your name' value={talkForm.name} onChange={(e) => setTalkForm({ ...talkForm, name: e.target.value })} />
            <input placeholder='Your email' type='email' value={talkForm.email} onChange={(e) => setTalkForm({ ...talkForm, email: e.target.value })} />
            <textarea rows={3} placeholder='Your message' value={talkForm.message} onChange={(e) => setTalkForm({ ...talkForm, message: e.target.value })} />
            <button className='btn'>Submit inquiry</button>
            {talkStatus.type !== 'idle' && <p className={`status ${talkStatus.type}`}>{talkStatus.message}</p>}
          </form>
        </motion.div>
      )}
    </section>
  );
}
