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
        autoPlay={isVisible}
        muted
        loop
        playsInline
        preload={isVisible ? 'auto' : 'none'}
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
    <section id="ai-services" ref={ref} className="ai-intro-section">
      <div className="container">
        <div className={`ai-intro-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="ai-intro-dots" aria-hidden="true">
            <span className="dot-lg" />
            <span className="dot-sm" />
          </div>
          <h2 className="ai-intro-title">Technology, shaped around your work</h2>
          <p className="ai-intro-subtitle">Useful products. Practical AI. Thoughtful automation.</p>
        </div>

        <div className={`ai-intro-videos-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <VideoCard
            src={MEDIA.aiServices.leftVideoSrc}
            poster={MEDIA.aiServices.leftPosterSrc}
            label="AI AGENTS"
            title="Assistants with a purpose"
            description="Task-focused agents designed around your knowledge, tools, and workflows."
            isVisible={isVisible}
          />
          <VideoCard
            src={MEDIA.aiServices.rightVideoSrc}
            poster={MEDIA.aiServices.rightPosterSrc}
            label="DIGITAL DELIVERY"
            title="From idea to usable software"
            description="Web and mobile development shaped around your users and how your business works."
            isVisible={isVisible}
          />
        </div>
        <div className={`ai-intro-bottom-content reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="ai-intro-bottom-text">
            Clear scope. Thoughtful build. Practical next steps.
          </p>
        </div>
      </div>
    </section>
  );
}
