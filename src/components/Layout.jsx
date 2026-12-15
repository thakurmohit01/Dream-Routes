import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { COMPANY, PACKAGES } from '../data.js';

const DEFAULT_SLUG = PACKAGES[0].slug;

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/packages', label: 'Packages', end: false },
  { to: '/gallery', label: 'Gallery', end: true },
  { to: '/blog', label: 'Blog', end: false },
  { to: '/my-bookings', label: 'My bookings', end: false },
  { to: '/contact', label: 'Contact', end: true },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container nav-bar">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              DR
            </span>
            <span>{COMPANY.name}</span>
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <Link
              to={`/book/${DEFAULT_SLUG}`}
              className="btn btn-sm nav-desktop-cta"
            >
              Book now
            </Link>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-menu"
          className={`nav-mobile ${menuOpen ? 'open' : ''}`}
          aria-label="Mobile navigation"
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to={`/book/${DEFAULT_SLUG}`} className="btn btn-block">
            Book now
          </Link>
        </nav>
      </header>

      <main id="main-content" className="app-main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>{COMPANY.name}</h3>
              <p className="footer-tagline">{COMPANY.footerLine}</p>
              <p>
                {COMPANY.tagline} Private cab tours and curated stays across
                Shimla, Manali, Solang Valley, and Naggar in Himachal Pradesh.
              </p>
            </div>

            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to={`/book/${DEFAULT_SLUG}`}>Book Shimla Manali</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Reach us</h4>
              <ul className="footer-links">
                <li>
                  Phone:{' '}
                  <a href={`tel:+91${COMPANY.phone}`}>+91 {COMPANY.phone}</a>
                </li>
                <li>
                  Email:{' '}
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </li>
                <li>Website: {COMPANY.website}</li>
                {COMPANY.offices.map((office) => (
                  <li key={office.label}>
                    <strong>{office.label}:</strong> {office.address}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </span>
            <span>Client Demo — No real payments processed</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
