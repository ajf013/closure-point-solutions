import React from 'react';
import PageMeta from '../components/PageMeta';
import StructuredData from '../components/StructuredData';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Services from '../components/Services';
import Industries from '../components/Industries';
import Reach from '../components/Reach';
import Process from '../components/Process';
import Technology from '../components/Technology';
import Why from '../components/Why';
import Impact from '../components/Impact';
import LeadershipBio from '../components/LeadershipBio';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: 'Closure Point Solutions',
  foundingDate: '2026',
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
  sameAs: ['https://www.linkedin.com/company/closure-point-solutions/home/'],
  url: 'https://closurepointsolutions.com',
  logo: 'https://closurepointsolutions.com/logo-mark.webp',
  image: 'https://closurepointsolutions.com/og-image.png',
  email: 'info@closurepointsolutions.com',
  telephone: '+91-9113811578',
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  description:
    'Specialist recruitment, contract staffing, and RPO services for Supply Chain, E-Commerce, Real Estate, and BFSI across India.',
};

const Home = () => {
  return (
    <main>
      <PageMeta
        title="Closure Point Solutions | Specialist Recruitment & Staffing"
        description="48-hour shortlist delivery for Supply Chain, E-Commerce, Real Estate, and BFSI. Full-Time Hiring, Contract Staffing, and RPO across Mumbai and 30+ Tier 2 cities in India."
        path="/"
      />
      <StructuredData data={ORG_SCHEMA} />
      <Hero />
      <Ticker />
      <Services />
      <Industries />
      <Reach />
      <Process />
      <Technology />
      <Why />
      <Impact />
      <LeadershipBio />
      <FAQ />
      <CTA />
    </main>
  );
};

export default Home;
