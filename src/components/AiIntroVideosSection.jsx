import React, { useEffect, useRef } from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './AiIntroVideosSection.css';

function VideoCard({ src, poster, label, title, description, isVisible }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return;
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => { });
    }
  }, [isVisible]);

  return (
    <article className="ai-intro-video-card">
      <video
        ref={videoRef}
        className="ai-intro-video"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="ai-intro-video-overlay" />
      <div className="ai-intro-card-content">
        <span className="ai-intro-card-label">{label}</span>
        <h3 className="ai-intro-card-title">{title}</h3>
        <p className="ai-intro-card-desc">{description}</p>
      </div>
    </article>
  );
}

export default function AiIntroVideosSection() {
  const [ref, isVisible] = useInView();

  return (
    <section ref={ref} className="ai-intro-section">
      <div className="container">
        <div className={`ai-intro-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="ai-intro-dots" aria-hidden="true">
            <span className="dot-lg" />
            <span className="dot-sm" />
          </div>
          <h2 className="ai-intro-title">Getting started has never been easier with AI</h2>
          <p className="ai-intro-subtitle">No experience required.</p>
        </div>

        <div className={`ai-intro-videos-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <VideoCard
            src={MEDIA.aiBuilder.leftVideoSrc}
            poster={MEDIA.aiBuilder.leftPosterSrc}
            label="DIGITAL INNOVATION"
            title="Creative Digital Experiences"
            description="Transforming ideas into powerful digital experiences through modern web technologies, creative design, and intelligent solutions."
            isVisible={isVisible}
          />
          <VideoCard
            src={MEDIA.aiBuilder.rightVideoSrc}
            poster={MEDIA.aiBuilder.rightPosterSrc}
            label="OUR EXPERTISE"
            title="Technology Meets Creativity"
            description="Explore how our innovative solutions combine design, technology, and AI to create meaningful digital experiences."
            isVisible={isVisible}
          />
        </div>
        {/* Squarespace-style content below videos */}
        <div className={`ai-intro-bottom-content reveal ${isVisible ? 'is-visible' : ''}`}>

          <p className="ai-intro-bottom-text">
            Blueprint AI, one of TIME'S Best Inventions of 2025*
          </p>
        </div>
      </div>
    </section>
  );
}
