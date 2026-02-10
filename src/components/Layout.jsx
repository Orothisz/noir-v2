import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE } from '../config/site';
import { getSiteContent } from '../lib/content';
import { clearAdminAuth, isAdminLoggedIn } from '../lib/auth';

export function Layout({ children }) {
  const [footer, setFooter] = useState(`© ${new Date().getFullYear()} Noir MUN`);
  const [authed, setAuthed] = useState(isAdminLoggedIn());

  useEffect(() => {
    getSiteContent().then((c) => setFooter(c.footerText || `© ${new Date().getFullYear()} Noir MUN`));
    const id = setInterval(() => setAuthed(isAdminLoggedIn()), 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className='site'>
      <header className='header'>
        <Link to='/' className='brand'><img src={SITE.logo} alt='Noir logo'/> <span>Noir</span></Link>
        <nav>
          <NavLink to='/register'>Register</NavLink>
          <NavLink to='/assistance'>Assistance</NavLink>
          <NavLink to='/committees'>Committees</NavLink>
          <NavLink to='/legal'>Legal</NavLink>
          {authed ? <NavLink to='/admin'>Admin</NavLink> : <NavLink to='/login'>Admin Login</NavLink>}
          {authed && <button className='btn ghost' onClick={() => { clearAdminAuth(); setAuthed(false); window.location.href = '/login'; }}>Logout</button>}
        </nav>
      </header>
      <main>{children}</main>
      <footer className='footer'>{footer}</footer>
    </div>
  );
}
