import React, { useEffect } from 'react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <PageMeta
        title="Privacy Policy | Closure Point Solutions"
        description="How Closure Point Solutions collects, uses, secures, and protects personal data across recruitment inquiries, live chat, and analytics."
        path="/privacy-policy"
      />
      <div className="container legal-container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Privacy Policy', path: '/privacy-policy' }]} />
        <div className="legal-header">
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-date">Last Updated: November 2026</p>
        </div>

        <div className="legal-content">
          <p>
            At Closure Point Solutions, we are committed to protecting the privacy and security of our clients, candidates, and website visitors. This Privacy Policy outlines how we collect, use, store, and safeguard personal information when you interact with our website, Hiring Inquiry form, and live support chat.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We collect information that you voluntarily provide when you submit a hiring inquiry, apply for a role, or speak with an advisor via our live chat widget—such as your full name, work email address, phone number, company name, and hiring requirements. When you grant analytics consent, we may also collect aggregated technical usage metrics (such as page views and device type) through Google Tag Manager.
          </p>

          <h2>2. How We Use Information</h2>
          <p>We process collected information strictly to:</p>
          <ul>
            <li>Respond to recruitment, staffing, and RPO consultation inquiries.</li>
            <li>Deliver candidate shortlists and manage client-candidate onboarding.</li>
            <li>Connect visitors with live recruitment advisors during chat sessions.</li>
            <li>Maintain site security, rate-limiting, and spam/bot protection.</li>
            <li>Measure website performance and improve user experience when analytics cookies are enabled.</li>
          </ul>

          <h2>3. Information Sharing &amp; Retention</h2>
          <p>
            Closure Point Solutions does not sell, rent, or trade your personal information. Inquiry and chat lead records are retained only as long as necessary to fulfill your request or meet legal obligations, and are shared only with authorized internal recruitment teams or infrastructure processors bound by confidentiality.
          </p>

          <h2>4. Data Security</h2>
          <p>
            All website traffic and chat communications are encrypted in transit via HTTPS/TLS. We apply access controls, rate limiting, and input validation to protect submitted records from unauthorized access, alteration, or disclosure.
          </p>

          <h2>5. Your Rights &amp; Contact</h2>
          <p>
            You may request access to, correction of, or deletion of your personal data at any time, or withdraw analytics consent via the Cookie Settings control in our footer. To exercise your privacy rights, contact us at{' '}
            <a href="mailto:info@closurepointsolutions.com">info@closurepointsolutions.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
