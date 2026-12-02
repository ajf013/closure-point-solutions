import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import StructuredData from './StructuredData';
import './Breadcrumbs.css';

const SITE_URL = 'https://closurepointsolutions.com';

const Breadcrumbs = ({ items = [] }) => {
  if (!items.length) return null;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${SITE_URL}${item.path}`,
    })),
  };

  return (
    <>
      <StructuredData data={schemaData} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path}>
                {isLast ? (
                  <span aria-current="page">{item.label}</span>
                ) : (
                  <>
                    <Link to={item.path} viewTransition>
                      {item.label}
                    </Link>
                    <ChevronRight size={14} aria-hidden="true" className="bc-sep" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
