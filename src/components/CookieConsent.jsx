import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { applyConsent, getStoredConsent } from '../utils/analytics';
import './CookieConsent.css';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(() => !getStoredConsent());
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
    const existing = getStoredConsent();
    return existing ? Boolean(existing.analytics) : true;
  });

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing) {
      applyConsent(existing);
    }

    const handleOpenSettings = () => {
      const current = getStoredConsent();
      setAnalyticsEnabled(current ? Boolean(current.analytics) : true);
      setShowPrefs(true);
      setIsVisible(true);
    };

    window.addEventListener('cps:open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('cps:open-cookie-settings', handleOpenSettings);
  }, []);

  if (!isVisible) return null;

  const handleAcceptAll = () => {
    applyConsent({ analytics: true, marketing: false });
    setIsVisible(false);
    setShowPrefs(false);
  };

  const handleEssentialOnly = () => {
    applyConsent({ analytics: false, marketing: false });
    setIsVisible(false);
    setShowPrefs(false);
  };

  const handleSavePrefs = () => {
    applyConsent({ analytics: analyticsEnabled, marketing: false });
    setIsVisible(false);
    setShowPrefs(false);
  };

  return (
    <aside
      className="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
    >
      <div className="cookie-banner-inner">
        <div className="cookie-banner-copy">
          <div className="cookie-banner-head">
            <ShieldCheck size={18} aria-hidden="true" />
            <h2 id="cookie-banner-title">Cookie &amp; Privacy Preferences</h2>
            {getStoredConsent() && (
              <button
                type="button"
                className="cookie-close-btn"
                onClick={() => setIsVisible(false)}
                aria-label="Close cookie preferences"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <p>
            We use essential cookies to keep live chat and navigation reliable, and optional analytics cookies to measure site performance.{' '}
            <Link to="/cookie-policy">Cookie Policy</Link> · <Link to="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>

        {showPrefs && (
          <div className="cookie-prefs-panel">
            <label className="cookie-toggle-row">
              <span>
                <strong>Strictly Necessary</strong>
                <small>Required for security, routing, and live chat sessions.</small>
              </span>
              <input type="checkbox" checked disabled aria-label="Strictly necessary cookies (always active)" />
            </label>
            <label className="cookie-toggle-row">
              <span>
                <strong>Performance &amp; Analytics</strong>
                <small>Aggregated page views and conversion metrics via Google Tag Manager.</small>
              </span>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
            </label>
          </div>
        )}

        <div className="cookie-banner-actions">
          <button
            type="button"
            className="cookie-btn cookie-btn-ghost"
            onClick={() => setShowPrefs((prev) => !prev)}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            {showPrefs ? 'Hide Options' : 'Preferences'}
          </button>
          <button type="button" className="cookie-btn cookie-btn-secondary" onClick={handleEssentialOnly}>
            Essential Only
          </button>
          {showPrefs ? (
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={handleSavePrefs}>
              Save Preferences
            </button>
          ) : (
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={handleAcceptAll}>
              Accept All
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default CookieConsent;
