import { useEffect, useMemo, useState } from 'react';
import { getAdminContent, getAdminKpi, getAdminMessages, getAdminStats, updateAdminContent } from '../lib/api';
import { clearAdminAuth, getAdminToken } from '../lib/auth';

const initialContent = {
  heroTitle: '', heroSubtitle: '', announcement: '', registerUrl: '', whatsapp: '', assistanceIntro: '', footerText: '',
  theme: { accent: '#d6c089', background: '#050516' },
  images: { heroBackdrop: '', venue: '' },
  sponsors: [],
  highlights: [],
};

export default function Admin() {
  const [tab, setTab] = useState('overview');
  const [token, setToken] = useState(getAdminToken() || localStorage.getItem('noir-admin-token') || '');
  const [stats, setStats] = useState(null);
  const [kpi, setKpi] = useState(null);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.allSettled([getAdminStats(), getAdminKpi(), getAdminMessages()]).then(([s, k, m]) => {
      if (s.status === 'fulfilled') setStats(s.value);
      if (k.status === 'fulfilled') setKpi(k.value);
      if (m.status === 'fulfilled') setMessages(m.value?.rows || m.value?.data || []);
      const errs = [s, k, m].filter((x) => x.status === 'rejected').map((x) => x.reason?.message).filter(Boolean);
      if (errs.length) setError(errs.join(' | '));
    });
  }, []);

  const canEdit = useMemo(() => token.trim().length > 0, [token]);

  const loadContent = async () => {
    setStatus('Loading content…');
    setError('');
    try {
      const j = await getAdminContent(token.trim());
      setContent({ ...initialContent, ...(j.data || {}) });
      setStatus('Content loaded.');
    } catch (e) {
      setError(e.message);
      setStatus('');
    }
  };

  const saveContent = async () => {
    setStatus('Saving content…');
    setError('');
    try {
      await updateAdminContent(token.trim(), content);
      setStatus('Saved successfully.');
    } catch (e) {
      setError(e.message);
      setStatus('');
    }
  };

  return (
    <section className='container'>
      <h1>Admin Dashboard</h1>
      <p>Operational dashboard + live website content/settings editor.</p>
      <div className='cta'>
        <button className='btn ghost' onClick={() => { clearAdminAuth(); window.location.href = '/login'; }}>Logout</button>
      </div>
      {error && <p className='status error'>{error}</p>}
      {status && <p className='status success'>{status}</p>}

      <div className='tabs'>
        <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>Overview</button>
        <button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}>Talk-to-us Feed</button>
        <button className={tab === 'cms' ? 'active' : ''} onClick={() => setTab('cms')}>Website CMS</button>
      </div>

      {tab === 'overview' && (
        <div className='cards'>
          <article className='card'>
            <h3>Stats</h3>
            {!stats ? <p>No stats available yet. Ensure API connectivity and incoming data.</p> : <pre>{JSON.stringify(stats, null, 2)}</pre>}
          </article>
          <article className='card'>
            <h3>KPI</h3>
            {!kpi ? <p>No KPI payload available yet. Check <code>/api/adm-kpi</code> backend configuration.</p> : <pre>{JSON.stringify(kpi, null, 2)}</pre>}
          </article>
        </div>
      )}

      {tab === 'messages' && (
        <article className='card'>
          <h3>Latest messages</h3>
          {!messages.length ? <p>No messages loaded.</p> : <pre>{JSON.stringify(messages.slice(0, 80), null, 2)}</pre>}
        </article>
      )}

      {tab === 'cms' && (
        <article className='card'>
          <h3>Website Content & Settings</h3>
          <p>Token-protected editor. Set <code>ADMIN_DASHBOARD_TOKEN</code> in env and use it below.</p>
          <div className='form'>
            <input placeholder='Admin token (auto-filled after login)' value={token} onChange={(e) => { setToken(e.target.value); localStorage.setItem('noir-admin-token', e.target.value); }} />
            <div className='cta'>
              <button className='btn ghost' onClick={loadContent} disabled={!canEdit}>Load Current Content</button>
              <button className='btn' onClick={saveContent} disabled={!canEdit}>Save Changes</button>
            </div>

            <input value={content.heroTitle} onChange={(e) => setContent({ ...content, heroTitle: e.target.value })} placeholder='Hero title' />
            <textarea rows={2} value={content.heroSubtitle} onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })} placeholder='Hero subtitle' />
            <input value={content.announcement} onChange={(e) => setContent({ ...content, announcement: e.target.value })} placeholder='Announcement banner text' />
            <input value={content.registerUrl} onChange={(e) => setContent({ ...content, registerUrl: e.target.value })} placeholder='Register URL' />
            <input value={content.whatsapp} onChange={(e) => setContent({ ...content, whatsapp: e.target.value })} placeholder='WhatsApp URL' />
            <textarea rows={2} value={content.assistanceIntro} onChange={(e) => setContent({ ...content, assistanceIntro: e.target.value })} placeholder='Assistance intro text' />
            <input value={content.footerText} onChange={(e) => setContent({ ...content, footerText: e.target.value })} placeholder='Footer text' />
            <input value={content.theme?.accent || ''} onChange={(e) => setContent({ ...content, theme: { ...(content.theme || {}), accent: e.target.value } })} placeholder='Theme accent color hex' />
            <input value={content.theme?.background || ''} onChange={(e) => setContent({ ...content, theme: { ...(content.theme || {}), background: e.target.value } })} placeholder='Theme background color hex' />
            <input value={content.images?.heroBackdrop || ''} onChange={(e) => setContent({ ...content, images: { ...(content.images || {}), heroBackdrop: e.target.value } })} placeholder='Hero backdrop image URL' />
            <input value={content.images?.venue || ''} onChange={(e) => setContent({ ...content, images: { ...(content.images || {}), venue: e.target.value } })} placeholder='Venue image URL' />
            <textarea rows={5} value={JSON.stringify(content.highlights || [], null, 2)} onChange={(e) => {
              try { setContent({ ...content, highlights: JSON.parse(e.target.value || '[]') }); } catch { setError('Invalid highlights JSON'); }
            }} placeholder='Highlights JSON array e.g. ["500+ delegates", "Top EB"]' />
            <textarea rows={8} value={JSON.stringify(content.sponsors || [], null, 2)} onChange={(e) => {
              try { setContent({ ...content, sponsors: JSON.parse(e.target.value || '[]') }); } catch { setError('Invalid sponsors JSON'); }
            }} placeholder='Sponsors JSON array e.g. [{"tier":"Title Partner","name":"Brand"}]' />
          </div>
        </article>
      )}
    </section>
  );
}
