import React from 'react';
import PageMeta from '../components/PageMeta';
import Hero from '../components/Hero';
import Ticker from '../components/Ticker';
import Services from '../components/Services';
import Industries from '../components/Industries';
import Reach from '../components/Reach';
import Process from '../components/Process';
import Technology from '../components/Technology';
import Why from '../components/Why';
import Impact from '../components/Impact';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <main>
      <PageMeta
        title="Closure Point Solutions | Specialist Recruitment & Staffing"
        description="48-hour shortlist delivery for Supply Chain, E-Commerce, and Real Estate. Full-Time Hiring, Contract Staffing, and RPO across 30+ Tier 2 cities in India."
        path="/"
      />
      <Hero />
      <Ticker />
      <Services />
      <Industries />
      <Reach />
      <Process />
      <Technology />
      <Why />
      <Impact />
      <CTA />
    </main>
  );
};

export default Home;
