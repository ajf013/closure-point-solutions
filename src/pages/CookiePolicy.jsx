import React, { useEffect } from 'react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

const CookiePolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent('cps:open-cookie-settings'));
  };

  return (
    <main className="legal-page">
      <PageMeta
        title="Cookie Policy | Closure Point Solutions"
        description="Details on essential and analytical cookies used by Closure Point Solutions and how to manage your consent preferences."
        path="/cookie-policy"
      />
      <div className="container legal-container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Cookie Policy', path: '/cookie-policy' }]} />
        <div className="legal-header">
          <h1 className="legal-title">Cookie Policy</h1>
          <p className="legal-date">Last Updated: November 2026</p>
        </div>

        <div className="legal-content">
          <p>
            Closure Point Solutions uses cookies and browser storage to deliver reliable site functionality, protect forms against automated abuse, and measure website performance when you grant consent.
          </p>

          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies and local storage entries are small files stored on your device by your browser. They allow the site to remember your consent preferences and maintain active communication sessions.
          </p>

          <h2>2. Categories We Use</h2>
          <ul>
            <li>
              <strong>Strictly Necessary Storage:</strong> Essential for remembering your cookie consent choice, maintaining live chat sessions, and enforcing anti-spam protections (such as Cloudflare Turnstile when enabled).
            </li>
            <li>
              <strong>Performance &amp; Analytical Cookies:</strong> Activated only when you choose &ldquo;Accept All&rdquo; or enable Analytics in Cookie Preferences. Used via Google Tag Manager to compile aggregate page view and conversion statistics.
            </li>
          </ul>

          <h2>3. Managing Your Cookie Preferences</h2>
          <p>
            You can update or withdraw your consent at any time using our Cookie Settings panel or through your browser controls.{' '}
            <button
              type="button"
              onClick={openCookiePreferences}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--primary)',
                fontWeight: 600,
                textDecoration: 'underline',
                cursor: 'pointer',
                font: 'inherit',
              }}
            >
              Open Cookie Preferences
            </button>
            .
          </p>
        </div>
      </div>
    </main>
  );
};

export default CookiePolicy;
