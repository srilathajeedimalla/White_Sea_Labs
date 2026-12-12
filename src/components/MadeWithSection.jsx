
import React from 'react';
import { MEDIA } from '../config/media';
import './MadeWithSection.css';

export default function MadeWithSection() {
  const cards = MEDIA.madeWithGallery.map((src, index) => ({
    id: `concept-${index + 1}`,
    src,
    alt: '',
    category: 'DIGITAL WORK',
    title: `Project ${String(index + 1).padStart(2, '0')}`,
  }));

  return (
    <section id="showcase" className="madewith-section">
      <div className="madewith-stage">

        <div className="madewith-cards">
          {cards.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className={`floating-showcase-card card-${index + 1}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="floating-showcase-image"
                loading="lazy"
              />

              <div className="floating-showcase-caption">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="madewith-center-content">
          <p className="madewith-eyebrow">
            BUILT WITH PURPOSE
          </p>

          <h2>
            Digital experiences,
            <span> shaped around you</span>
          </h2>

          <p className="madewith-description">
            Realistic project environments for web, mobile, AI, and search engagements.
          </p>
        </div>

        <div className="madewith-bottom-gradient"></div>
      </div>
    </section>
  );
}
