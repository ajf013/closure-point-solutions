import React from 'react';
import { ArrowRight } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import { trackEvent } from '../utils/analytics';
import heroAvif1200 from '../assets/images/hero-operations-team-1200.avif';
import heroAvif800 from '../assets/images/hero-operations-team-800.avif';
import heroWebp1200 from '../assets/images/hero-operations-team-1200.webp';
import heroWebp800 from '../assets/images/hero-operations-team-800.webp';
import heroJpg from '../assets/images/hero-operations-team.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-content">
            <p className="hero-eyebrow">Specialist Recruitment &amp; Staffing</p>
            <h1 className="hero-hl">
              Hiring <em>Excellence</em>
              <br />
              for Niche <em>Sectors.</em>
            </h1>
            <p className="hero-sub">
              End-to-end talent solutions for Supply Chain, E-Commerce, and Real Estate across India, delivered with domain rigor and AI screening speed.
            </p>
            <div className="hero-btns">
              <a
                href="#cta"
                className="btn-p"
                onClick={() => trackEvent('cta_click', { location: 'hero' })}
              >
                Request a 48h Shortlist <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#services" className="hero-secondary-link">
                Explore Services
              </a>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-photo-frame">
            <picture>
              <source
                type="image/avif"
                srcSet={`${heroAvif800} 800w, ${heroAvif1200} 1200w`}
                sizes="(max-width: 1100px) 100vw, 45vw"
              />
              <source
                type="image/webp"
                srcSet={`${heroWebp800} 800w, ${heroWebp1200} 1200w`}
                sizes="(max-width: 1100px) 100vw, 45vw"
              />
              <img
                src={heroJpg}
                alt="Closure Point Solutions recruitment and operations leaders reviewing supply chain talent analytics"
                width="1200"
                height="900"
                fetchPriority="high"
                decoding="async"
                className="hero-photo"
              />
            </picture>
          </div>

          <div className="hero-stats-panel">
            <div className="stat-main">
              <div className="stat-n">
                <AnimatedNumber end={48} suffix="h" />
              </div>
              <div className="stat-l">Average Shortlist Delivery</div>
            </div>
            <div className="stat-grid">
              <div className="stat-box">
                <div className="stat-n">
                  <AnimatedNumber end={500} suffix="+" />
                </div>
                <div className="stat-l">Successful Placements</div>
              </div>
              <div className="stat-box">
                <div className="stat-n">
                  <AnimatedNumber end={92} suffix="%" />
                </div>
                <div className="stat-l">Offer-to-Joining Ratio</div>
              </div>
              <div className="stat-box">
                <div className="stat-n">
                  <AnimatedNumber end={3} />
                </div>
                <div className="stat-l">Core Niche Sectors</div>
              </div>
              <div className="stat-box">
                <div className="stat-n">
                  <AnimatedNumber end={85} suffix="%" />
                </div>
                <div className="stat-l">Client Retention YoY</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
