import React, { useEffect } from 'react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

const Disclaimer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <PageMeta
        title="Disclaimer | Closure Point Solutions"
        description="Legal disclaimer regarding general information, hiring benchmarks, and external links on Closure Point Solutions."
        path="/disclaimer"
      />
      <div className="container legal-container">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Disclaimer', path: '/disclaimer' }]} />
        <div className="legal-header">
          <h1 className="legal-title">Disclaimer</h1>
          <p className="legal-date">Last Updated: November 2026</p>
        </div>

        <div className="legal-content">
          <p>
            The information provided on the Closure Point Solutions website is for general informational purposes only. While we strive to keep service descriptions and operational metrics accurate and current, all recruitment engagements are governed by formal client agreements.
          </p>

          <h2>1. No Professional Legal or Financial Advice</h2>
          <p>
            Content on this site—including compensation benchmarking or compliance summaries—does not constitute legal, tax, or financial advice. Clients should consult qualified legal or compliance counsel for jurisdiction-specific matters.
          </p>

          <h2>2. External Links</h2>
          <p>
            Where this website links to external third-party websites, Closure Point Solutions does not control and is not responsible for the content, security, or privacy practices of those sites.
          </p>

          <h2>3. Service Availability &amp; Accuracy</h2>
          <p>
            We take reasonable steps to maintain uninterrupted availability and accurate content, and reserve the right to update service descriptions, metrics, and policies without prior notice.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Disclaimer;
