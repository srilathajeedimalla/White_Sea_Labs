
import React from 'react';
import { useInView } from '../hooks/useInView';
import './FinalCtaSection.css';

export default function FinalCtaSection() {
  const [ref, isVisible] = useInView();

  return (
    <section
      id="cta"
      ref={ref}
      className="cta-section"
    >
      {/* BACKGROUND VIDEO */}

      <video
        className="cta-background-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src="/assets/videos/cta/cta-background.mp4"
          type="video/mp4"
        />
      </video>

      {/* VIDEO OVERLAY */}

      <div className="cta-video-overlay"></div>

      {/* CENTER CONTENT */}

      <div className="cta-content-wrapper">
        <div
          className={`cta-inner ${isVisible ? 'is-visible' : ''
            }`}
        >
          <h2 className="cta-title">
            Start your free website trial
            <span> today</span>
          </h2>

          <p className="cta-subtitle">
            No credit card required. Cancel anytime.
          </p>

          <a
            href="#hero"
            className="cta-btn"
          >
            GET STARTED
          </a>
        </div>
      </div>
    </section>
  );
}
