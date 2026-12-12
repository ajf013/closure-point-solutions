import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CookieConsent from './components/CookieConsent';
import { trackPageView } from './utils/analytics';

const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const AgentPortal = lazy(() => import('./pages/AgentPortal'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));

function AppContent() {
  const location = useLocation();
  const isAgentPortal = location.pathname.startsWith('/agent-portal');

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal], [data-aos]');
    if (!nodes.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    // Scroll to hash target when navigating to /#section from another route
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    } else {
      window.scrollTo(0, 0);
    }

    // Track SPA route views in GTM dataLayer
    const timer = setTimeout(() => {
      trackPageView(`${location.pathname}${location.hash}`, document.title);
    }, 60);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  if (isAgentPortal) {
    return (
      <div className="app">
        <Suspense fallback={<div className="route-loading" aria-live="polite" />}>
          <Routes>
            <Route path="/agent-portal" element={<AgentPortal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      <div key={location.pathname} className="page-transition">
        <Suspense fallback={<div className="route-loading" style={{ minHeight: '60dvh' }} aria-live="polite" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/supply-chain-recruitment" element={<GuidePage slug="supply-chain-recruitment" />} />
            <Route path="/ecommerce-recruitment" element={<GuidePage slug="ecommerce-recruitment" />} />
            <Route path="/real-estate-recruitment" element={<GuidePage slug="real-estate-recruitment" />} />
            <Route path="/bfsi-recruitment" element={<GuidePage slug="bfsi-recruitment" />} />
            <Route path="/tier-2-hiring-india" element={<GuidePage slug="tier-2-hiring-india" />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
      <CookieConsent />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
