import { Link, NavLink } from 'react-router-dom';
import { SITE } from '../config/site';

export function Layout({ children }) {
  return (
    <div className='site'>
      <header className='header'>
        <Link to='/' className='brand'><img src={SITE.logo} alt='Noir logo'/> <span>Noir</span></Link>
        <nav>
          <NavLink to='/register'>Register</NavLink>
          <NavLink to='/assistance'>Assistance</NavLink>
          <NavLink to='/committees'>Committees</NavLink>
          <NavLink to='/legal'>Legal</NavLink>
          <NavLink to='/admin'>Admin</NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className='footer'>© {new Date().getFullYear()} Noir MUN</footer>
    </div>
  );
}
