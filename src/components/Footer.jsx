import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('cps:open-cookie-settings'));
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="ft-top">
          <div className="ft-info">
            <Link to="/" viewTransition className="ft-logo">
              <img src="/logo-mark.webp" alt="" width="40" height="40" loading="lazy" />
              <span>Closure Point Solutions</span>
            </Link>
            <p className="ft-desc">
              Specialist talent solutions for Supply Chain, E-Commerce, Real Estate, and BFSI across India.
            </p>
          </div>

          <div className="ft-col">
            <h2 className="ft-col-title">Services</h2>
            <ul>
              <li><Link to="/#services">Full-Time Hiring</Link></li>
              <li><Link to="/#services">Contract Staffing</Link></li>
              <li><Link to="/#services">RPO Services</Link></li>
              <li><Link to="/#services">Recruitment Analytics</Link></li>
            </ul>
          </div>

          <div className="ft-col">
            <h2 className="ft-col-title">Hiring Guides</h2>
            <ul>
              <li><Link to="/supply-chain-recruitment" viewTransition>Supply Chain Hiring</Link></li>
              <li><Link to="/ecommerce-recruitment" viewTransition>E-Commerce Hiring</Link></li>
              <li><Link to="/real-estate-recruitment" viewTransition>Real Estate Hiring</Link></li>
              <li><Link to="/bfsi-recruitment" viewTransition>BFSI Hiring</Link></li>
              <li><Link to="/tier-2-hiring-india" viewTransition>Tier 2 City Hiring</Link></li>
            </ul>
          </div>

          <div className="ft-col">
            <h2 className="ft-col-title">Connect</h2>
            <ul>
              <li><Link to="/#cta">Request a 48h Shortlist</Link></li>
              <li><a href="mailto:info@closurepointsolutions.com">info@closurepointsolutions.com</a></li>
              <li><a href="tel:+919113811578">+91 9113811578</a></li>
              <li>
                <a
                  href="https://www.linkedin.com/company/closure-point-solutions/home/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <p className="ft-copy">
            &copy; {currentYear} Closure Point Solutions. All rights reserved.
          </p>
          <div className="ft-social">
            <Link to="/privacy-policy" viewTransition>Privacy Policy</Link>
            <Link to="/terms-of-service" viewTransition>Terms &amp; Conditions</Link>
            <Link to="/cookie-policy" viewTransition>Cookie Policy</Link>
            <Link to="/disclaimer" viewTransition>Disclaimer</Link>
            <a href="https://twelve.tools" target="_blank" rel="noopener">Twelve Tools</a>
            <button type="button" className="ft-cookie-btn" onClick={openCookieSettings}>
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
