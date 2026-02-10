import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAdminAuth } from '../lib/auth';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setStatus({ type: 'error', message: 'Enter username and password.' });
      return;
    }

    setStatus({ type: 'loading', message: 'Signing in…' });
    try {
      const r = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j?.error || 'Login failed');

      setAdminAuth({ loggedIn: true, username: j.username, token: j.token, at: Date.now() });
      setStatus({ type: 'success', message: 'Login successful. Redirecting…' });
      navigate('/admin');
    } catch (e2) {
      setStatus({ type: 'error', message: e2.message });
    }
  };

  return (
    <section className='container'>
      <h1>Admin Login</h1>
      <p>Protected access for dashboard and content management.</p>
      <form className='form' onSubmit={submit}>
        <input placeholder='Username' value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input type='password' placeholder='Password' value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className='btn'>Sign in</button>
      </form>
      {status.type !== 'idle' && <p className={`status ${status.type}`}>{status.message}</p>}
    </section>
  );
}
