import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';
import './Header.css';

const NAV_LINKS = [
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Industries', href: '#industries', id: 'industries' },
  { name: 'Process', href: '#process', id: 'process' },
  { name: 'Technology', href: '#tech', id: 'tech' },
  { name: 'Why CPS', href: '#why', id: 'why' },
  { name: 'Impact', href: '#impact', id: 'impact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      if (!isHome) {
        setActiveSection('');
        return;
      }

      const scrollPosition = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(NAV_LINKS[i].id);
        if (sec && sec.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setIsMobileMenuOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    document.body.style.overflow = '';
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e, href, isCta = false) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (isCta) {
      trackEvent('cta_click', { location: 'header' });
    }

    if (isHome) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      }
    } else {
      navigate(`/${href}`, { viewTransition: true });
    }
  };

  return (
    <header>
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
        <div className="container nav-inner">
          <Link
            to="/"
            viewTransition
            className="nav-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src="/logo-mark.webp" alt="" width="40" height="40" />
            <span className="logo-text">Closure Point Solutions</span>
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={`/${link.href}`}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="/#cta"
              className="nav-cta"
              onClick={(e) => handleLinkClick(e, '#cta', true)}
            >
              Request Shortlist
            </a>
          </div>

          <button
            type="button"
            className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div
          className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!isMobileMenuOpen}
        >
          <button
            type="button"
            className="mobile-close"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            &times;
          </button>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={`/${link.href}`}
              className={`mob-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/#cta"
            className="mob-link cta"
            onClick={(e) => handleLinkClick(e, '#cta', true)}
          >
            Request Shortlist
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
