import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { nav, youtubeLive } from '../data/siteData.js';

function NavItem({ item, onNavigate, isMobile }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(item.children?.length);
  const childActive = hasChildren && item.children.some((c) => location.pathname === c.path);
  const isActive = location.pathname === item.path || childActive;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  return (
    <li className={`nav-item ${hasChildren ? 'has-dropdown' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-item__row">
        <NavLink
          to={item.path}
          end={item.path === '/'}
          className={({ isActive: active }) => `nav-link ${active || childActive ? 'is-active' : ''}`}
          onClick={() => onNavigate?.()}
          aria-current={isActive ? 'page' : undefined}
          aria-expanded={hasChildren ? open : undefined}
        >
          {item.label}
        </NavLink>
        {hasChildren && (
          <button
            type="button"
            className="nav-toggle"
            aria-label={`${open ? 'Close' : 'Open'} ${item.label} menu`}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <ChevronDown size={15} />
          </button>
        )}
      </div>
      {hasChildren && (
        <ul className={`dropdown ${open ? 'is-open' : ''}`}>
          {item.children.map((child) => (
            <li key={child.path}>
              <NavLink to={child.path} className="dropdown__link" onClick={onNavigate}>
                <span>{child.label}</span>
                <ArrowRight size={14} />
              </NavLink>
            </li>
          ))}
        </ul>
      )}
      {isMobile && !hasChildren && <span className={`nav-marker ${isActive ? 'is-active' : ''}`} />}
    </li>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen);
    return () => document.body.classList.remove('menu-open');
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Logo onClick={() => setMobileOpen(false)} />

          <nav className="desktop-nav" aria-label="Main navigation">
            <ul className="nav-list">
              {nav.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              className="header-live"
              href={youtubeLive.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Watch our services live on YouTube"
            >
              <span className="live-dot" aria-hidden="true" />
              <span className="header-live__label">Watch Live</span>
            </a>
            <Link to="/giving" className="btn btn--gold btn--small header-give">
              Give <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="menu-button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-panel ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="container mobile-nav" aria-label="Mobile navigation">
          <ul>
            {nav.map((item) => (
              <NavItem key={item.label} item={item} isMobile onNavigate={() => setMobileOpen(false)} />
            ))}
          </ul>
          <div className="mobile-panel__footer">
            <Link to="/contact" className="btn btn--gold" onClick={() => setMobileOpen(false)}>
              Join Us <ArrowRight size={16} />
            </Link>
            <a
              href={youtubeLive.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline-light"
              onClick={() => setMobileOpen(false)}
            >
              <span className="live-dot" aria-hidden="true" /> Watch Live
            </a>
            <p>{'Thogoto, Kenya · All are welcome'}</p>
          </div>
        </nav>
      </div>
      {mobileOpen && <button className="menu-backdrop" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    </>
  );
}
