import React from 'react';
import { Shield, Video, Users, Calendar, BarChart3, Database } from 'lucide-react';
import techAvif800 from '../assets/images/tech-platform-preview-800.avif';
import techAvif480 from '../assets/images/tech-platform-preview-480.avif';
import techWebp800 from '../assets/images/tech-platform-preview-800.webp';
import techWebp480 from '../assets/images/tech-platform-preview-480.webp';
import techJpg from '../assets/images/tech-platform-preview.jpg';
import './Technology.css';

const Technology = () => {
  const techs = [
    {
      title: 'AI Candidate Screening',
      desc: 'Every CV scored and ranked against your JD parameters before human review. Faster, sharper, bias-reduced shortlists.',
      icon: <Shield aria-hidden="true" />,
    },
    {
      title: 'AI Video Calling & Screening',
      desc: 'Structured AI-assisted video interviews with automated scoring and playback for consistent candidate evaluations.',
      icon: <Video aria-hidden="true" />,
    },
    {
      title: 'Recruitment CRM',
      desc: 'Every candidate interaction tracked internally so qualified talent never falls through the cracks across mandates.',
      icon: <Users aria-hidden="true" />,
    },
    {
      title: 'Interview Slot Management',
      desc: 'Self-scheduling, automated reminders, and calendar sync eliminate back-and-forth so interviews confirm instantly.',
      icon: <Calendar aria-hidden="true" />,
    },
    {
      title: 'HR Analytics Dashboard',
      desc: 'We monitor hiring funnels, TAT metrics, and quality scores to continuously optimize outcomes for every client.',
      icon: <BarChart3 aria-hidden="true" />,
    },
    {
      title: 'Applicant Tracking System',
      desc: 'An integrated ATS powers our end-to-end pipeline from mandate intake to offer rollout with zero manual gaps.',
      icon: <Database aria-hidden="true" />,
    },
  ];

  return (
    <section id="tech" className="tech-section section">
      <div className="container">
        <div className="tech-header-grid">
          <div className="tech-top" data-reveal="heading">
            <div className="stag">Technology Edge</div>
            <h2 className="dsp">Our Tech <em>Advantage</em></h2>
            <p className="body-text" style={{ marginTop: '1.25rem', maxWidth: '520px' }}>
              We invest in our dedicated Tech Wing to source faster, screen smarter, and deliver sharper hiring outcomes on every mandate.
            </p>
          </div>

          <div className="tech-preview-frame" data-reveal="heading">
            <picture>
              <source
                type="image/avif"
                srcSet={`${techAvif480} 480w, ${techAvif800} 800w`}
                sizes="(max-width: 960px) 100vw, 460px"
              />
              <source
                type="image/webp"
                srcSet={`${techWebp480} 480w, ${techWebp800} 800w`}
                sizes="(max-width: 960px) 100vw, 460px"
              />
              <img
                src={techJpg}
                alt="Closure Point Solutions AI candidate screening and recruitment analytics dashboard preview"
                width="800"
                height="500"
                loading="lazy"
                decoding="async"
                className="tech-preview-img"
              />
            </picture>
          </div>
        </div>

        <div className="tech-grid" data-reveal="stagger">
          {techs.map((t) => (
            <div key={t.title} className="tech-card">
              <div className="tech-icon">{t.icon}</div>
              <h3 className="tech-ttl">{t.title}</h3>
              <p className="tech-desc">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
