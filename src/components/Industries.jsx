import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

import scmAvif800 from '../assets/images/industry-supply-chain-800.avif';
import scmAvif480 from '../assets/images/industry-supply-chain-480.avif';
import scmWebp800 from '../assets/images/industry-supply-chain-800.webp';
import scmWebp480 from '../assets/images/industry-supply-chain-480.webp';
import scmJpg from '../assets/images/industry-supply-chain.jpg';

import ecomAvif800 from '../assets/images/industry-ecommerce-800.avif';
import ecomAvif480 from '../assets/images/industry-ecommerce-480.avif';
import ecomWebp800 from '../assets/images/industry-ecommerce-800.webp';
import ecomWebp480 from '../assets/images/industry-ecommerce-480.webp';
import ecomJpg from '../assets/images/industry-ecommerce.jpg';

import reAvif800 from '../assets/images/industry-realestate-800.avif';
import reAvif480 from '../assets/images/industry-realestate-480.avif';
import reWebp800 from '../assets/images/industry-realestate-800.webp';
import reWebp480 from '../assets/images/industry-realestate-480.webp';
import reJpg from '../assets/images/industry-realestate.jpg';
import bfsiJpg from '../assets/images/industry-bfsi.jpg';

import './Industries.css';

const Industries = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const industries = [
    {
      id: 'supply-chain',
      name: 'Supply Chain & Logistics',
      guidePath: '/supply-chain-recruitment',
      roles: ['Procurement Managers', 'Logistics Coordinators', 'Warehouse Ops Leaders', 'SCM Analysts', '3PL & 4PL Specialists'],
      quote: 'Supply chains move at the speed of talent. We build pipelines in the roles that keep operations running before you even need them.',
      image: {
        avifSrcSet: `${scmAvif480} 480w, ${scmAvif800} 800w`,
        webpSrcSet: `${scmWebp480} 480w, ${scmWebp800} 800w`,
        fallback: scmJpg,
        alt: 'Logistics operations leader coordinating inventory in an automated fulfillment center',
      },
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce & Retail Tech',
      guidePath: '/ecommerce-recruitment',
      roles: ['Category Managers', 'Growth & Performance Marketers', 'Marketplace Ops', 'D2C Brand Leads', 'Tech Product Managers'],
      quote: 'E-commerce evolves overnight. We stay ahead of the talent curve so our clients always have the people who drive growth.',
      image: {
        avifSrcSet: `${ecomAvif480} 480w, ${ecomAvif800} 800w`,
        webpSrcSet: `${ecomWebp480} 480w, ${ecomWebp800} 800w`,
        fallback: ecomJpg,
        alt: 'E-commerce category and product managers collaborating over retail storefront analytics',
      },
    },
    {
      id: 'real-estate',
      name: 'Real Estate & PropTech',
      guidePath: '/real-estate-recruitment',
      roles: ['Sales & CRM Leaders', 'Project Management', 'PropTech Product Leads', 'Asset & Facility Managers', 'Real Estate Analysts'],
      quote: 'Property deals are built on trust and relationships, and so is great hiring. We bring both to every mandate we take on.',
      image: {
        avifSrcSet: `${reAvif480} 480w, ${reAvif800} 800w`,
        webpSrcSet: `${reWebp480} 480w, ${reWebp800} 800w`,
        fallback: reJpg,
        alt: 'Commercial real estate and PropTech project leads reviewing architectural plans',
      },
    },
    {
      id: 'bfsi',
      name: 'BFSI — Banking & Financial Services',
      guidePath: '/bfsi-recruitment',
      roles: [
        'Relationship Managers',
        'Credit & Risk Analysts',
        'Wealth & Private Banking Advisors',
        'Branch & Regional Sales Heads',
        'FinTech Product & Compliance Leads',
      ],
      quote: 'Financial services trust is built on precision and domain judgment. We deliver vetted banking, NBFC, and FinTech talent ready to perform from day one.',
      image: {
        fallback: bfsiJpg,
        alt: 'Indian banking and financial services leaders reviewing portfolio analytics in a Mumbai office',
      },
    },
  ];

  const handleToggle = (index, name) => {
    const nextIndex = openIndex === index ? -1 : index;
    setOpenIndex(nextIndex);
    if (nextIndex !== -1) {
      trackEvent('industry_accordion_open', { industry: name });
    }
  };

  return (
    <section id="industries" className="industries-section section">
      <div className="container">
        <div className="industries-top" data-aos="fade-up">
          <div className="top-content">
            <div className="stag ind-stag">Industries We Serve</div>
            <h2 className="dsp ind-dsp">Fewer Industries.<br /><em>Deeper Expertise.</em></h2>
          </div>
          <p className="industries-intro">
            We deliberately serve fewer industries so we can serve them better than anyone else. We know the sectors, the roles, and the talent landscape.
          </p>
        </div>

        <div className="industries-list" data-aos="fade-up">
          {industries.map((ind, i) => {
            const isOpen = openIndex === i;

            return (
              <div
                key={ind.id}
                className={`industry-item ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  className="industry-hdr"
                  onClick={() => handleToggle(i, ind.name)}
                  aria-expanded={isOpen}
                  aria-controls={`industry-body-${ind.id}`}
                >
                  <span className="ind-name">{ind.name}</span>
                  <span className="ind-arr" aria-hidden="true">
                    <Plus size={20} className="plus-icon" />
                  </span>
                </button>
                <div
                  id={`industry-body-${ind.id}`}
                  className="industry-body"
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <div className="ind-roles">
                    <h3>Key Roles We Fill</h3>
                    <ul>
                      {ind.roles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="ind-quote">
                    <blockquote>{ind.quote}</blockquote>
                    <Link to={ind.guidePath} viewTransition className="ind-guide-link">
                      View {ind.name} Hiring Guide <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="ind-media">
                    <picture>
                      {ind.image.avifSrcSet && (
                        <source
                          type="image/avif"
                          srcSet={ind.image.avifSrcSet}
                          sizes="(max-width: 768px) 100vw, 320px"
                        />
                      )}
                      {ind.image.webpSrcSet && (
                        <source
                          type="image/webp"
                          srcSet={ind.image.webpSrcSet}
                          sizes="(max-width: 768px) 100vw, 320px"
                        />
                      )}
                      <img
                        src={ind.image.fallback}
                        alt={ind.image.alt}
                        width="800"
                        height="533"
                        loading="lazy"
                        decoding="async"
                        className="ind-img"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
