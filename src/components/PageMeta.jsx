import React from 'react';

const SITE_URL = 'https://closurepointsolutions.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

/**
 * Sets per-route document title, meta description, canonical URL, hreflang,
 * and social tags using React 19 native head element hoisting.
 */
const PageMeta = ({
  title = 'Closure Point Solutions | Specialist Recruitment & Staffing',
  description = 'Closure Point Solutions provides specialist recruitment, contract staffing, and RPO services for Supply Chain, E-Commerce, and Real Estate across India.',
  path = '/',
  noindex = false,
  ogImage = DEFAULT_IMAGE,
}) => {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {!noindex && (
        <>
          <link rel="alternate" hrefLang="en-in" href={canonicalUrl} />
          <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />
        </>
      )}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Closure Point Solutions" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </>
  );
};

export default PageMeta;
