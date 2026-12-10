import React, { useEffect, useState } from 'react';
import { MEDIA } from '../config/media';
import './Hero.css';

export default function Hero() {
  const videos = MEDIA.hero.videos;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (videos.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % videos.length);
    }, MEDIA.hero.rotationIntervalMs);
    return () => clearInterval(timer);
  }, [videos.length]);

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
              className="hero-video"
              src={video.src}
              poster={video.poster}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        ))}
        <div className="hero-overlay" />
      </div>

      {/* Centered Hero Copy */}
      <div className="hero-content container">
        <p className="hero-eyebrow">All-in-one website platform</p>
        <h1 className="hero-title">A website makes it real</h1>
        <div className="hero-cta-group">
          <a href="#cta" className="btn-primary hero-btn">
            GET STARTED
          </a>
          <p className="hero-subtext">Start for free. No credit card required.</p>
        </div>
      </div>
    </section>
  );
}
