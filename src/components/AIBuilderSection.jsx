
import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import './AIBuilderSection.css';

export default function AIBuilderSection() {
  const [domain, setDomain] = useState('');
  const [searchedDomain, setSearchedDomain] = useState('');
  const [ref, isVisible] = useInView();

  const handleSearch = (e) => {
    e.preventDefault();

    const cleaned = domain.trim().toLowerCase();

    if (!cleaned) return;

    const result = cleaned.includes('.')
      ? cleaned
      : `${cleaned}.com`;

    setSearchedDomain(result);
  };

  return (
    <section
      id="ai-builder"
      ref={ref}
      className="ai-section domain-hero-section"
    >
      <div className="domain-hero-content">

        {/* Main Heading */}
        <div className={`domain-hero-header reveal ${isVisible ? 'is-visible' : ''}`}>

          <h2 className="domain-hero-title">
            Find the perfect domain
            <br />
            for your website
          </h2>

        </div>

        {/* Domain Search Bar */}
        <div className={`domain-hero-search-wrapper reveal ${isVisible ? 'is-visible' : ''}`}>

          <form
            className="domain-hero-search"
            onSubmit={handleSearch}
          >

            <span className="domain-search-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </span>

            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Start your search here"
              aria-label="Search for a domain"
              className="domain-hero-input"
            />

            <button
              type="submit"
              className="domain-hero-submit"
              aria-label="Search domain"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>

          </form>

          {searchedDomain && (
            <p className="domain-hero-result" role="status">
              Domain search preview: <strong>{searchedDomain}</strong>.
              Connect a domain registrar to check live availability.
            </p>
          )}

          {/* Transfer Domain */}
          <p className="domain-transfer-text">
            Already have a domain?{' '}
            <a href="#domains">
              Transfer your domain
            </a>
          </p>

        </div>

      </div>
    </section>
  );
}
