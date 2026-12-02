import React, { useEffect } from 'react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <PageMeta
        title="Terms & Conditions | Closure Point Solutions"
        description="Terms and Conditions governing the use of the Closure Point Solutions website, recruitment inquiries, and staffing services."
        path="/terms-of-service"
      />
      <div className="container legal-container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Terms & Conditions', path: '/terms-of-service' }]} />
        <div className="legal-header">
          <h1 className="legal-title">Terms &amp; Conditions</h1>
          <p className="legal-date">Last Updated: November 2026</p>
        </div>

        <div className="legal-content">
          <p>
            Welcome to Closure Point Solutions. By accessing or using our website and recruitment services, you agree to be bound by these Terms &amp; Conditions. If you do not agree with any part of these terms, please refrain from using our website.
          </p>

          <h2>1. Scope of Services</h2>
          <p>
            These Terms govern your access to the Closure Point Solutions website, inquiry forms, and live chat channels. Specific commercial engagements—including Full-Time Hiring, Contract Staffing, and Recruitment Process Outsourcing (RPO)—are additionally governed by mutually executed service agreements and statements of work.
          </p>

          <h2>2. Acceptable Use</h2>
          <p>You agree to use our website only for lawful business or career inquiries. You must not:</p>
          <ul>
            <li>Submit automated spam, false leads, or abusive traffic to our inquiry forms or live chat backend.</li>
            <li>Attempt to bypass access controls, probe internal endpoints, or disrupt service availability.</li>
            <li>Use the site in violation of applicable Indian or international laws and regulations.</li>
          </ul>

          <h2>3. Intellectual Property</h2>
          <p>
            All trademarks, brand assets, copy, layouts, and source code on this website are owned by Closure Point Solutions or its licensors. You may not reproduce, republish, or create derivative works without prior written consent.
          </p>

          <h2>4. Disclaimer of Warranties</h2>
          <p>
            Our website and informational materials are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. Turnaround benchmarks (such as 48-hour shortlist delivery) represent typical service targets and are formalized per mandate.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Closure Point Solutions shall not be liable for any indirect, incidental, or consequential damages arising out of your use of, or inability to access, this website.
          </p>

          <h2>6. Governing Law &amp; Contact</h2>
          <p>
            These Terms are governed by the laws of India. Questions regarding these Terms may be directed to{' '}
            <a href="mailto:info@closurepointsolutions.com">info@closurepointsolutions.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
};

export default TermsOfService;
