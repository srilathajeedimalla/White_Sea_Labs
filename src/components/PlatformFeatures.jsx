import React, { useCallback, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './PlatformFeatures.css';

export default function PlatformFeatures() {
  const items = MEDIA.features;
  const total = items.length;
  const [startIndex, setStartIndex] = useState(0);
  const [ref, isVisible] = useInView();
  const touchStartX = useRef(null);

  const goNext = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const visibleCards = Array.from({ length: 4 }, (_, offset) => {
    const idx = (startIndex + offset) % total;
    return { ...items[idx], _key: `${items[idx].id}-${idx}` };
  });

  return (
    <section
      id="platform-features"
      ref={ref}
      className="platform-section"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container">
        <div className={`platform-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="platform-title">Everything you need on one platform</h2>
          <p className="platform-subtitle">
            Power your day-to-day with all the tools and AI guidance you need to manage your
            business, seamlessly integrated in one place.
          </p>
        </div>

        <div className="platform-grid">
          {visibleCards.map((feat) => (
            <article key={feat._key} className="feature-card">
              {feat.mediaType === 'video' ? (
                <video
                  className="feature-bg-img"
                  src={feat.videoSrc}
                  poster={feat.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img src={feat.src} alt={feat.title} className="feature-bg-img" />
              )}
              <div className="feature-overlay" />
              <div className="feature-text">
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-desc">{feat.description}</p>
              </div>
              <span className="feature-arrow" aria-hidden="true">
                →
              </span>
            </article>
          ))}
        </div>

        {/* Bottom-right Previous & Next circular arrow buttons */}
        <div className="platform-controls">
          <button
            type="button"
            className="platform-arrow-btn"
            onClick={goPrev}
            aria-label="Previous featured images"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="platform-arrow-btn"
            onClick={goNext}
            aria-label="Next featured images"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
