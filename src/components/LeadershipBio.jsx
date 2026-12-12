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
  const personSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Richard Robbin',
      jobTitle: 'Founder & Managing Partner, Closure Point Solutions',
      sameAs: ['https://www.linkedin.com/company/closure-point-solutions/home/'],
      worksFor: {
        '@type': 'Organization',
        name: 'Closure Point Solutions',
        url: 'https://closurepointsolutions.com',
      },
      knowsAbout: [
        'Supply Chain Recruitment',
        'E-Commerce Talent Acquisition',
        'Real Estate & PropTech Staffing',
        'BFSI Recruitment',
        'Tier 2 City Hiring India',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Sivaramakrishnan',
      jobTitle: 'Co-Founder & Managing Partner, Closure Point Solutions',
      sameAs: ['https://www.linkedin.com/company/closure-point-solutions/home/'],
      worksFor: {
        '@type': 'Organization',
        name: 'Closure Point Solutions',
        url: 'https://closurepointsolutions.com',
      },
      knowsAbout: [
        'Supply Chain Recruitment',
        'E-Commerce Talent Acquisition',
        'Real Estate & PropTech Staffing',
        'BFSI Recruitment',
        'Tier 2 City Hiring India',
      ],
    },
  ];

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
                alt="Portrait of Richard Robbin, Founder & Managing Partner of Closure Point Solutions"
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
              <span>Founded 2026 · Domain-Led Practice</span>
            </div>
            <h2 className="leadership-title">
              Richard Robbin, <em>Founder &amp; Managing Partner</em>
            </h2>
            <p className="leadership-co-title">
              Sivaramakrishnan, <em>Co-Founder &amp; Managing Partner</em>
            </p>
            <p className="leadership-copy">
              Founded in 2026 by Richard Robbin and Sivaramakrishnan, Closure Point Solutions was built for hiring leaders who need specialist recruiters rather than generalist CV forwarders. Every mandate across Supply Chain, E-Commerce, Real Estate, and BFSI combines AI screening speed with hands-on domain judgment through 90-day onboarding.
            </p>
            <div className="leadership-meta">
              <span>Supply Chain &amp; 3PL</span>
              <span>·</span>
              <span>E-Commerce &amp; D2C</span>
              <span>·</span>
              <span>Real Estate &amp; PropTech</span>
              <span>·</span>
              <span>BFSI</span>
              <span>·</span>
              <a
                href="https://www.linkedin.com/company/closure-point-solutions/home/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipBio;
