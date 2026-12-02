import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import StructuredData from './StructuredData';
import './FAQ.css';

const FAQ_ITEMS = [
  {
    q: 'How fast can Closure Point Solutions deliver an initial candidate shortlist?',
    a: 'For most mandates across Supply Chain, E-Commerce, and Real Estate, we deliver a calibrated shortlist of screened candidates within 48 hours of mandate intake.',
  },
  {
    q: 'Which geographies and Tier 2 cities do you cover?',
    a: 'We recruit across metro hubs and 30+ Tier 2 cities in India—including Pune, Jaipur, Indore, Surat, Nagpur, Chandigarh, Lucknow, Coimbatore, Vizag, and Kochi.',
  },
  {
    q: 'What is the difference between your Contract Staffing and RPO models?',
    a: 'Contract Staffing covers rapid short- or long-term deployment where we manage payroll, statutory compliance, and scaling. RPO embeds dedicated hiring pods into your HR team with defined SLAs and funnel analytics.',
  },
  {
    q: 'How do you maintain shortlist quality at 48-hour speed?',
    a: 'Every role goes through domain-specific JD calibration, AI-assisted CV scoring against role parameters, and structured technical/cultural screening by sector recruiters before reaching your desk.',
  },
  {
    q: 'Do you handle statutory compliance and payroll for contract hires?',
    a: 'Yes. For all contract staffing mandates, Closure Point Solutions manages onboarding, payroll processing, PF/ESIC compliance, and contract renewals end to end.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="faq-section section">
      <StructuredData data={faqSchema} />
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro" data-reveal="heading">
            <div className="stag">Common Questions</div>
            <h2 className="dsp">
              Hiring <em>Clarity</em>
            </h2>
            <p className="faq-sub">
              Straight answers on turnaround times, Tier 2 coverage, RPO engagements, and compliance.
            </p>
          </div>

          <div className="faq-list" data-reveal="stagger">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                  <div
                    id={`faq-a-${idx}`}
                    className="faq-a"
                    role="region"
                    aria-hidden={!isOpen}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
