import { useEffect, useState } from 'react';
import { inquirySchema } from '../lib/validators';
import { sendInquiry } from '../lib/api';
import { applySEO } from '../lib/seo';

export default function Assistance() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState({ loading: false, done: '', error: '' });
  useEffect(() => applySEO({ title: 'Assistance', path: '/assistance' }), []);

  const submit = async (e) => {
    e.preventDefault();
    setState({ loading: false, done: '', error: '' });
    const parsed = inquirySchema.safeParse(form);
    if (!parsed.success) {
      setState({ loading: false, done: '', error: parsed.error.issues[0].message });
      return;
    }
    setState({ loading: true, done: '', error: '' });
    try {
      await sendInquiry(form);
      setState({ loading: false, done: 'Your message has been sent. Team Noir will reach out shortly.', error: '' });
      setForm({ name: '', email: '', message: '' });
    } catch (e2) {
      setState({ loading: false, done: '', error: e2.message });
    }
  };

  return (
    <section className='container'>
      <h1>Assistance</h1>
      <p>Need portfolio support, committee guidance, or registration help? Send us a message.</p>
      <form onSubmit={submit} className='form'>
        <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder='Name' />
        <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} placeholder='Email' />
        <textarea value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} placeholder='Your message' rows={5} />
        <button className='btn' disabled={state.loading}>{state.loading ? 'Sending...' : 'Send Message'}</button>
      </form>
      {!!state.error && <p className='status error'>{state.error}</p>}
      {!!state.done && <p className='status success'>{state.done}</p>}
    </section>
  );
}
