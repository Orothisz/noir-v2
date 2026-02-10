import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../lib/validators';
import { registerDelegate } from '../lib/api';
import { COMMITTEES } from '../config/site';

const DRAFT_KEY = 'noir-v3-register-draft';

export default function Register() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, reset } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'),
  });

  useEffect(() => {
    const sub = watch((value) => localStorage.setItem(DRAFT_KEY, JSON.stringify(value)));
    return () => sub.unsubscribe();
  }, [watch]);

  const onSubmit = async (values) => {
    setStatus({ type: 'loading', message: 'Submitting registration…' });
    try {
      await registerDelegate(values);
      setStatus({ type: 'success', message: 'Registration submitted. Team Noir will verify shortly.' });
      localStorage.removeItem(DRAFT_KEY);
      reset({});
    } catch (e) {
      setStatus({ type: 'error', message: e.message });
    }
  };

  return (
    <section className='container'>
      <h1>Register</h1>
      <p>Registration + payment proof flow compatible with Apps Script proxies.</p>
      <form onSubmit={handleSubmit(onSubmit)} className='form'>
        <input placeholder='Full name' {...register('fullName')} /><small>{errors.fullName?.message}</small>
        <input placeholder='Email' {...register('email')} /><small>{errors.email?.message}</small>
        <input placeholder='WhatsApp Number' {...register('whatsappNumber')} /><small>{errors.whatsappNumber?.message}</small>
        <input placeholder='Phone (optional)' {...register('phone')} />
        <input placeholder='Institution' {...register('institution')} /><small>{errors.institution?.message}</small>
        <input type='number' placeholder='Grade' {...register('grade')} />
        <input type='number' placeholder='MUN Experience' {...register('munExperience')} />
        <select {...register('committeePref1')}><option value=''>Committee Pref 1</option>{COMMITTEES.map(c=><option key={c.name}>{c.name}</option>)}</select>
        <select {...register('committeePref2')}><option value=''>Committee Pref 2</option>{COMMITTEES.map(c=><option key={c.name}>{c.name}</option>)}</select>
        <input placeholder='Portfolio preference 1 (optional)' {...register('portfolioPref1')} />
        <input placeholder='Portfolio preference 2 (optional)' {...register('portfolioPref2')} />
        <input placeholder='Payment proof link (Drive/Imgur etc.)' {...register('paymentProofLink')} />
        <textarea rows={4} placeholder='Why should we allot your top preference?' {...register('justification')} />
        <button className='btn' disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit'}</button>
      </form>
      {status.type !== 'idle' && <p role='status' className={`status ${status.type}`}>{status.message}</p>}
    </section>
  );
}
