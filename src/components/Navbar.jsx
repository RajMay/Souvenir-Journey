import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/#categories', label: 'Explore' },
  { to: '/#packages', label: 'Packages' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          <span className="logo-mark">SJ</span>
          <span className="logo-text">
            Souvenir Journey
            <small>Travel & Tours</small>
          </span>
        </Link>
        <nav className="nav-links">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={pathname === to || (to === '/' && pathname === '/') ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/package/family-malaysia-singapore" className="btn btn-primary nav-cta">
          View Featured Trip
        </Link>
      </div>
    </header>
  );
}
