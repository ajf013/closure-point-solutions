export const CONSENT_STORAGE_KEY = 'cps_cookie_consent_v1';

/**
 * Reads stored user cookie consent preferences safely.
 */
export const getStoredConsent = () => {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/**
 * Updates Google Consent Mode v2 state and persists preference.
 */
export const applyConsent = ({ analytics = false, marketing = false }) => {
  const payload = {
    essential: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors in private browsing modes
  }

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('consent', 'update', {
      analytics_storage: payload.analytics ? 'granted' : 'denied',
      ad_storage: payload.marketing ? 'granted' : 'denied',
      ad_user_data: payload.marketing ? 'granted' : 'denied',
      ad_personalization: payload.marketing ? 'granted' : 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
    });

    window.dataLayer.push({
      event: 'consent_preference_updated',
      analytics_consent: payload.analytics,
      marketing_consent: payload.marketing,
    });
  }

  return payload;
};

/**
 * Pushes an analytics event to GTM dataLayer if analytics consent is granted
 * (or pushes essential structural events safely under Consent Mode v2).
 */
export const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined') return;
  const consent = getStoredConsent();
  if (consent && !consent.analytics) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
};

/**
 * Records SPA route navigation events for GTM / GA4.
 */
export const trackPageView = (pathname, title) => {
  trackEvent('virtual_page_view', {
    page_path: pathname,
    page_title: title || document.title,
  });
};
