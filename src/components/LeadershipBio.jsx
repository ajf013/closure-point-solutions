import React from 'react';
import { ShieldCheck } from 'lucide-react';
import StructuredData from './StructuredData';
import founderAvif640 from '../assets/images/founder-portrait-640.avif';
import founderAvif320 from '../assets/images/founder-portrait-320.avif';
import founderWebp640 from '../assets/images/founder-portrait-640.webp';
import founderWebp320 from '../assets/images/founder-portrait-320.webp';
import founderJpg from '../assets/images/founder-portrait.jpg';
import './LeadershipBio.css';

const LeadershipBio = () => {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Closure Point Practice Leadership',
    jobTitle: 'Specialist Recruitment Practice Lead',
    worksFor: {
      '@type': 'Organization',
      name: 'Closure Point Solutions',
      url: 'https://closurepointsolutions.com',
    },
    knowsAbout: [
      'Supply Chain Recruitment',
      'E-Commerce Talent Acquisition',
      'Real Estate & PropTech Staffing',
      'Tier 2 City Hiring India',
    ],
  };

  return (
    <section id="leadership" className="leadership-section section">
      <StructuredData data={personSchema} />
      <div className="container">
        <div className="leadership-card" data-reveal="heading">
          <div className="leadership-media">
            <picture>
              <source
                type="image/avif"
                srcSet={`${founderAvif320} 320w, ${founderAvif640} 640w`}
                sizes="(max-width: 768px) 160px, 220px"
              />
              <source
                type="image/webp"
                srcSet={`${founderWebp320} 320w, ${founderWebp640} 640w`}
                sizes="(max-width: 768px) 160px, 220px"
              />
              <img
                src={founderJpg}
                alt="Practice leadership at Closure Point Solutions"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="leadership-img"
              />
            </picture>
          </div>
          <div className="leadership-body">
            <div className="leadership-badge">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Domain-Led Practice</span>
            </div>
            <h2 className="leadership-title">
              Accountable Leadership Behind Every <em>Mandate</em>
            </h2>
            <p className="leadership-copy">
              Closure Point Solutions was built by specialist recruiters and operations advisors who saw generalist agencies miss the nuances of logistics corridors, D2C unit economics, and real estate sales cycles. Every mandate is led by a domain practice lead—combining AI screening speed with human judgment from intake through 90-day onboarding.
            </p>
            <div className="leadership-meta">
              <span>Supply Chain &amp; 3PL</span>
              <span>·</span>
              <span>E-Commerce &amp; D2C</span>
              <span>·</span>
              <span>Real Estate &amp; PropTech</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipBio;
