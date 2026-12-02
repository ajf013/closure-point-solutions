import React from 'react';

/**
 * Renders a JSON-LD structured data script tag for search engines.
 */
const StructuredData = ({ data }) => {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

export default StructuredData;
