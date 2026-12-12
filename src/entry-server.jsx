import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import GuidePage from './pages/GuidePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Disclaimer from './pages/Disclaimer';
import NotFound from './pages/NotFound';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <div className="app">
        <Header />
        <div className="page-transition">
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
        </div>
        <Footer />
      </div>
    </StaticRouter>
  );
}
