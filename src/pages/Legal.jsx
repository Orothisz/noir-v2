import { useEffect } from 'react';
import { applySEO } from '../lib/seo';

export default function Legal() {
  useEffect(() => applySEO({ title: 'Legal', path: '/legal' }), []);
  return <section className='container'><h1>Legal</h1><p>By using this website, you agree to Noir MUN terms, privacy, and communication policies.</p></section>;
}
