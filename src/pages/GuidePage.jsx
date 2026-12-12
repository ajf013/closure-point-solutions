import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import StructuredData from '../components/StructuredData';
import { GUIDE_PAGES } from '../data/guides';
import './GuidePage.css';

const GuidePage = ({ slug }) => {
  const guide = GUIDE_PAGES[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!guide) return null;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: guide.title,
    description: guide.metaDescription,
    provider: {
      '@type': 'EmploymentAgency',
      name: 'Closure Point Solutions',
      url: 'https://closurepointsolutions.com',
      founder: [
        {
          '@type': 'Person',
          name: 'Richard Robbin',
        },
        {
          '@type': 'Person',
          name: 'Sivaramakrishnan',
        },
      ],
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    url: `https://closurepointsolutions.com${guide.path}`,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <main className="guide-page">
      <PageMeta
        title={guide.metaTitle}
        description={guide.metaDescription}
        path={guide.path}
      />
      <StructuredData data={serviceSchema} />
      <StructuredData data={faqSchema} />

      <div className="container guide-container">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: guide.title, path: guide.path },
          ]}
        />

        <header className="guide-hero">
          <p className="guide-eyebrow">{guide.eyebrow}</p>
          <h1 className="guide-title">{guide.title}</h1>
          <div className="guide-meta-row">
            <span>
              <Clock size={14} aria-hidden="true" /> Last Updated: {guide.lastUpdated}
            </span>
            <span>By Richard Robbin &amp; Sivaramakrishnan, Managing Partners</span>
          </div>

          <div className="guide-tldr" role="note" aria-label="Quick Summary">
            <strong>Quick Summary</strong>
            <p>{guide.tldr}</p>
          </div>
        </header>

        <section className="guide-section">
          <h2>Key Roles &amp; Coverage</h2>
          <ul className="guide-roles-grid">
            {guide.roles.map((role) => (
              <li key={role}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="guide-section">
          <h2>{guide.comparisonTitle}</h2>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  {guide.comparisonHeaders.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.comparisonRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, idx) => (
                      <td key={idx}>{idx === 0 ? <strong>{cell}</strong> : cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="guide-section">
          <h2>Frequently Asked Questions</h2>
          <div className="guide-faq-list">
            {guide.faqs.map((item) => (
              <article key={item.q} className="guide-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-cta-box">
          <div>
            <h2>Need a calibrated shortlist within 48 hours?</h2>
            <p>
              Share your mandate and our domain recruiters will deliver screened candidates tailored to your location and compensation band.
            </p>
          </div>
          <Link to="/#cta" className="btn-p">
            Request a 48h Shortlist <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
};

export default GuidePage;
