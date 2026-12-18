import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo';
import './Navbar.css';
const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/designers', label: 'Collections' },
  { to: '/services', label: 'Services' },
  { to: '/founder', label: 'Founder' },
  { to: '/contact', label: 'Contact' },
];
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

   return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandLogo />
        <nav className="primary-nav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink style={{textDecoration:"none"}}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <Link to="/designers" className="btn btn-primary btn-sm header-cta">
            <Sparkles size={15} />
            Explore Collections
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
         {mobileOpen && (
        <div className="mobile-nav-drawer">
          <nav aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                  style={{textDecoration:"none"}}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `mobile-nav-link${isActive ? ' active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mobile-nav-cta">
              <Link to="/designers" className="btn btn-primary btn-full">
                Explore Collections
              </Link>
              <Link to="/contact" className="btn btn-outline btn-full">
                Book Consultation
              </Link>
            </div>  
          </nav>
        </div>
      )}
      </header>
  );
}