import { useEffect, useState } from 'react';
import { getAdminKpi, getAdminMessages, getAdminStats } from '../lib/api';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [kpi, setKpi] = useState(null);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.allSettled([getAdminStats(), getAdminKpi(), getAdminMessages()])
      .then(([s, k, m]) => {
        if (s.status === 'fulfilled') setStats(s.value);
        if (k.status === 'fulfilled') setKpi(k.value);
        if (m.status === 'fulfilled') setMessages(m.value?.rows || m.value?.data || []);
        const errs = [s, k, m].filter((x) => x.status === 'rejected').map((x) => x.reason?.message).filter(Boolean);
        if (errs.length) setError(errs.join(' | '));
      });
  }, []);

  return (
    <section className='container'>
      <h1>Admin</h1>
      <p>Compatibility dashboard for stats + “Talk to us” messages + KPI feeds.</p>
      {error && <p className='status error'>{error}</p>}
      <h2>Stats</h2>
      <pre>{JSON.stringify(stats, null, 2)}</pre>
      <h2>KPI</h2>
      <pre>{JSON.stringify(kpi, null, 2)}</pre>
      <h2>Messages</h2>
      {!messages.length ? <p>No messages loaded.</p> : <pre>{JSON.stringify(messages.slice(0, 50), null, 2)}</pre>}
    </section>
  );
}
