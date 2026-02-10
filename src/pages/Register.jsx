import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../lib/validators';
import { registerDelegate } from '../lib/api';
import { COMMITTEES } from '../config/site';
import { applySEO } from '../lib/seo';

const DRAFT_KEY = 'noir-v2-register-draft';

export default function Register() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'),
  });

  useEffect(() => applySEO({ title: 'Register', path: '/register' }), []);
  useEffect(() => {
    const sub = watch((value) => localStorage.setItem(DRAFT_KEY, JSON.stringify(value)));
    return () => sub.unsubscribe();
  }, [watch]);

  const onSubmit = async (values) => {
    setStatus({ type: 'loading', message: 'Submitting registration...' });
    try {
      await registerDelegate(values);
      setStatus({ type: 'success', message: 'Registration submitted successfully.' });
    } catch (e) {
      setStatus({ type: 'error', message: e.message });
    }
  };

  return (
    <section className='container'>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className='form'>
        <input placeholder='Full name' {...register('fullName')} aria-invalid={!!errors.fullName} />
        <small>{errors.fullName?.message}</small>
        <input placeholder='Email' {...register('email')} />
        <small>{errors.email?.message}</small>
        <input placeholder='WhatsApp Number' {...register('whatsappNumber')} />
        <small>{errors.whatsappNumber?.message}</small>
        <input placeholder='Institution' {...register('institution')} />
        <input type='number' placeholder='Grade' {...register('grade')} />
        <input type='number' placeholder='MUN Experience' {...register('munExperience')} />
        <select {...register('committeePref1')}><option value=''>Committee Pref 1</option>{COMMITTEES.map(c=><option key={c}>{c}</option>)}</select>
        <select {...register('committeePref2')}><option value=''>Committee Pref 2</option>{COMMITTEES.map(c=><option key={c}>{c}</option>)}</select>
        <input placeholder='Payment proof link (Drive/Imgur etc.)' {...register('paymentProofLink')} />
        <button className='btn' disabled={isSubmitting}>{isSubmitting ? 'Submitting...' : 'Submit'}</button>
      </form>
      {status.type !== 'idle' && <p role='status' className={`status ${status.type}`}>{status.message}</p>}
    </section>
  );
}
