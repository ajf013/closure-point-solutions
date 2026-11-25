import React from 'react';
import { Briefcase, Users, Clock, BarChart3 } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Full-Time Hiring',
      desc: 'Strategic permanent placements with role-specific talent mapping and industry-benchmarked compensation guidance.',
      icon: <Briefcase size={30} strokeWidth={1.5} aria-hidden="true" />,
      items: ['Role-specific talent mapping', 'End-to-end candidate journey', 'Compensation benchmarking']
    },
    {
      title: 'Contract Staffing',
      desc: 'Flexible short and long-term staffing with rapid talent deployment. Compliance, payroll, and scaling fully managed.',
      icon: <Users size={30} strokeWidth={1.5} aria-hidden="true" />,
      items: ['Rapid talent deployment', 'Compliance & payroll managed', 'Scale up or down seamlessly']
    },
    {
      title: 'RPO Services',
      desc: 'Full recruitment process outsourcing with dedicated hiring pods, measurable SLAs, and seamless HR system integration.',
      icon: <Clock size={30} strokeWidth={1.5} aria-hidden="true" />,
      items: ['Dedicated hiring pods', 'Measurable SLAs', 'Reduced time-to-fill']
    },
    {
      title: 'Recruitment Analytics',
      desc: 'Data-driven hiring insights including funnel analytics, pipeline reporting, offer-to-join tracking, and industry benchmarking.',
      icon: <BarChart3 size={30} strokeWidth={1.5} aria-hidden="true" />,
      items: ['Funnel & pipeline analytics', 'Offer-to-join tracking', 'Industry benchmarking']
    }
  ];

  return (
    <section id="services" className="services-section section">
      <div className="container">
        <div className="services-top" data-aos="fade-up">
          <div className="stag">Our Services</div>
          <div className="services-header">
            <h2 className="dsp">What <em>We Do</em></h2>
            <p className="services-sub">
              Four core service pillars built to cover every stage of your talent journey, from permanent placements to hiring intelligence.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="service-card"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="svc-icon">{svc.icon}</div>
              <h3 className="svc-ttl">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>
              <ul className="svc-list">
                {svc.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
