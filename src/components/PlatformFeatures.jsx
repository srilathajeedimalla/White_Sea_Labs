import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './PlatformFeatures.css';

export default function PlatformFeatures() {
  const items = MEDIA.features;
  const cloneCount = Math.min(items.length, 5);
  const [ref, isVisible] = useInView();
  const trackRef = useRef(null);
  const carouselCards = [
    ...items.slice(-cloneCount).map((feature) => ({
      feature,
      key: `clone-before-${feature.id}`,
      isClone: true,
    })),
    ...items.map((feature) => ({
      feature,
      key: feature.id,
      isClone: false,
    })),
    ...items.slice(0, cloneCount).map((feature) => ({
      feature,
      key: `clone-after-${feature.id}`,
      isClone: true,
    })),
  ];

  useLayoutEffect(() => {
    const track = trackRef.current;
    const firstCard = track?.querySelector('.feature-card');
    if (!track || !firstCard) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollLeft = (firstCard.getBoundingClientRect().width + gap) * cloneCount;
  }, [cloneCount]);

  const scrollByCard = useCallback((direction) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector('.feature-card');
    if (!track || !firstCard) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: track.scrollLeft + (step * direction),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const handleLoopScroll = useCallback(() => {
    const track = trackRef.current;
    const firstCard = track?.querySelector('.feature-card');
    if (!track || !firstCard) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const loopStart = step * cloneCount;
    const loopEnd = loopStart + (step * items.length);

    if (track.scrollLeft < loopStart) {
      track.scrollLeft += step * items.length;
    } else if (track.scrollLeft >= loopEnd) {
      track.scrollLeft -= step * items.length;
    }
  }, [cloneCount, items.length]);

  const handleKeyDown = useCallback((event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByCard(event.key === 'ArrowRight' ? 1 : -1);
    }
  }, [scrollByCard]);

  return (
    <section
      id="platform-features"
      ref={ref}
      className="platform-section"
    >
      <div className="container">
        <div className={`platform-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="platform-title">A considered approach to every build</h2>
          <p className="platform-subtitle">
            From discovery and technical foundations to integrations, delivery, and search,
            each engagement is shaped around your goals.
          </p>
        </div>

        <div
          id="platform-carousel"
          ref={trackRef}
          className="platform-grid"
          role="region"
          aria-roledescription="carousel"
          aria-label="Build approach examples"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onScroll={handleLoopScroll}
        >
          {carouselCards.map(({ feature: feat, key, isClone }) => (
            <article
              key={key}
              className="feature-card"
              aria-hidden={isClone || undefined}
            >
              {feat.mediaType === 'video' && !isClone ? (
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
                <img
                  src={feat.src}
                  alt={isClone ? '' : feat.alt}
                  className="feature-bg-img"
                  loading="lazy"
                  decoding="async"
                />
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
            onClick={() => scrollByCard(-1)}
            aria-label="Previous featured images"
            aria-controls="platform-carousel"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="platform-arrow-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Next featured images"
            aria-controls="platform-carousel"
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
