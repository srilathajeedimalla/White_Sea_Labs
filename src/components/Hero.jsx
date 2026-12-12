import React, { useEffect, useRef, useState } from 'react';
import { MEDIA } from '../config/media';
import { SITE_DATA } from '../config/siteData';
import './Hero.css';

export default function Hero() {
  const videos = MEDIA.hero.videos;
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    if (videos.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % videos.length);
    }, MEDIA.hero.rotationIntervalMs);
    return () => clearInterval(timer);
  }, [videos.length]);

  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    if (!activeVideo) return;

    activeVideo.play().catch(() => {});
    return () => activeVideo.pause();
  }, [activeIndex]);

  return (
    <section id="hero" className="hero-section">
      {/* Background Video Stack */}
      <div className="hero-video-layer" aria-hidden="true">
        {videos.map((video, idx) => (
          <div
            key={video.id}
            className={`hero-video-slide ${idx === activeIndex ? 'is-active' : ''}`}
          >
            <video
              ref={(element) => {
                videoRefs.current[idx] = element;
              }}
              className="hero-video"
              src={video.src}
              poster={video.poster}
              autoPlay={idx === activeIndex}
              muted
              loop
              playsInline
              preload={idx === activeIndex ? 'auto' : 'none'}
            />
          </div>
        ))}
        <div className="hero-overlay" />
      </div>

      {/* Centered Hero Copy */}
      <div className="hero-content container">
        <p className="hero-eyebrow">WEB, MOBILE, AI & SEARCH SERVICES</p>
        <h1 className="hero-title">Digital solutions built around your business</h1>
        <div className="hero-cta-group">
          <a
            href={SITE_DATA.contact.whatsapp}
            className="btn-primary hero-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK A CONSULTATION
          </a>
          <p className="hero-subtext">Bring your goals. We’ll help shape the next step.</p>
        </div>
      </div>
    </section>
  );
}
