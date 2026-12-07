import React from 'react';
import CountUp from 'react-countup';

const AnimatedNumber = ({ end, suffix = '', prefix = '', decimals = 0, duration = 1.6 }) => {
  if (end === undefined || end === null) return <span>0</span>;

  // Render final value directly during SSR pre-rendering for SEO & zero-flash FCP
  if (typeof window === 'undefined') {
    return (
      <span>
        {prefix}
        {end}
        {suffix}
      </span>
    );
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <CountUp
      start={prefersReducedMotion ? end : 0}
      end={end}
      duration={prefersReducedMotion ? 0 : duration}
      decimals={decimals}
      prefix={prefix}
      suffix={suffix}
      enableScrollSpy={!prefersReducedMotion}
      scrollSpyOnce={true}
    >
      {({ countUpRef }) => <span ref={countUpRef} />}
    </CountUp>
  );
};

export default AnimatedNumber;
