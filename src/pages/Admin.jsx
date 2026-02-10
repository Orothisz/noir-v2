import { useEffect, useState } from 'react';
import { getAdminStats } from '../lib/api';
import { applySEO } from '../lib/seo';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    applySEO({ title: 'Admin', path: '/admin' });
    getAdminStats().then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <section className='container'>
      <h1>Admin</h1>
      {error && <p className='status error'>{error}</p>}
      {!stats && !error && <p>Loading admin stats...</p>}
      {stats && <pre>{JSON.stringify(stats, null, 2)}</pre>}
    </section>
  );
}
