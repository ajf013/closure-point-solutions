import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Award, Zap, ArrowRight } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import tier2MapSvg from '../assets/images/tier2-india-hubs.svg';
import './Reach.css';

const Reach = () => {
  const cards = [
    {
      title: 'Local Talent Intelligence',
      desc: 'Active candidate pipelines in 30+ Tier 2 cities across every sector we serve.',
      color: 'var(--primary)',
      icon: <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      title: 'Proven in Non-Metro Markets',
      desc: 'Successfully closed roles in manufacturing hubs, logistics corridors, and real estate growth zones.',
      color: 'var(--secondary)',
      icon: <Award size={20} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      title: 'Same Speed. Same Quality.',
      desc: 'AI screening workflows and niche expertise deliver Tier 1 hiring outcomes wherever you operate.',
      color: 'var(--accent)',
      icon: <Zap size={20} strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  return (
    <section id="reach" className="reach-section section">
      <div className="container">
        <div className="reach-inner">
          <div className="reach-content" data-reveal="heading">
            <div className="stag">Our Reach</div>
            <h2 className="dsp">Looking to expand to <em>Tier 2 Cities?</em></h2>
            <p className="reach-sub">
              Non-metro hiring is where we thrive.
            </p>
            <p className="body-text" style={{ marginBottom: '2rem' }}>
              Most staffing firms avoid non-metro markets. We lean in. Closure Point maintains active talent pipelines, local employer networks, and proven hiring playbooks in 30+ Tier 2 cities across India.
            </p>
            <div className="reach-stats">
              <div className="r-stat">
                <div className="r-n">
                  <AnimatedNumber end={30} suffix="+" />
                </div>
                <div className="r-l">Tier 2 Cities</div>
              </div>
              <div className="r-stat">
                <div className="r-n">
                  <AnimatedNumber end={48} suffix="h" />
                </div>
                <div className="r-l">Shortlist TAT</div>
              </div>
              <div className="r-stat">
                <div className="r-n">
                  <AnimatedNumber end={100} suffix="%" />
                </div>
                <div className="r-l">Quality Parity</div>
              </div>
            </div>
            <div style={{ marginTop: '1.75rem' }}>
              <Link to="/tier-2-hiring-india" viewTransition className="btn-p">
                Explore Tier 2 Hiring Playbook <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="reach-visual-col" data-reveal="stagger">
            <div className="reach-map-frame">
              <img
                src={tier2MapSvg}
                alt="Map highlighting Closure Point Solutions hiring corridors across Mumbai and 30+ Tier 2 cities in India"
                width="640"
                height="420"
                loading="lazy"
                decoding="async"
                className="reach-map-img"
              />
            </div>

            <div className="reach-cards">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="reach-card"
                  style={{ borderLeftColor: card.color }}
                >
                  <div className="reach-card-head">
                    <span className="reach-card-icon" style={{ color: card.color }}>
                      {card.icon}
                    </span>
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reach;
