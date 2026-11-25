import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import './NotFound.css';

const NotFound = () => {
  return (
    <main className="not-found-page">
      <PageMeta
        title="Page Not Found (404) | Closure Point Solutions"
        description="The page you requested could not be found on Closure Point Solutions."
        path="/404"
        noindex
      />
      <div className="container not-found-inner">
        <div className="not-found-badge">
          <Compass size={16} aria-hidden="true" />
          <span>404 — Route Not Found</span>
        </div>
        <h1 className="not-found-title">
          This page isn’t on our <em>mandate.</em>
        </h1>
        <p className="not-found-desc">
          The link you followed may have moved or no longer exists. Return to the main site or reach our recruitment desk directly.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn-p">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link to="/#cta" className="btn-g">
            Request a 48h Shortlist
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
