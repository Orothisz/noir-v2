import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE, COMMITTEES, ROMAN_IMAGES } from '../config/site';
import { applySEO } from '../lib/seo';

export default function Home() {
  useEffect(() => applySEO({ title: 'Home', path: '/' }), []);
  return (
    <section className='container'>
      <h1>{SITE.title}</h1>
      <p>{SITE.description}</p>
      <div className='cta'>
        <a href={SITE.registerUrl} className='btn'>Register Now</a>
        <Link to='/assistance' className='btn ghost'>Get Assistance</Link>
      </div>
      <h2>Committees</h2>
      <ul>{COMMITTEES.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className='roman-grid'>{ROMAN_IMAGES.map((img, i)=><img loading='lazy' decoding='async' src={img} key={i} alt=''/> )}</div>
    </section>
  );
}
