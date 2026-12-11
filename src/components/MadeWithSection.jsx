
import React from 'react';
import { MEDIA } from '../config/media';
import './MadeWithSection.css';

export default function MadeWithSection() {
  const cards = MEDIA.madeWithGallery.map((src, index) => ({
    id: `concept-${index + 1}`,
    src,
    alt: `Illustrative digital interface concept ${index + 1}`,
    category: 'INTERFACE STUDY',
    title: `Concept ${String(index + 1).padStart(2, '0')}`,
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
                alt={item.alt || item.title}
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
            ILLUSTRATIVE DIRECTIONS
          </p>

          <h2>
            Digital experiences,
            <span> shaped around you</span>
          </h2>

          <p className="madewith-description">
            Visual studies of digital interfaces, offered as inspiration rather than client case studies.
          </p>
        </div>

        <div className="madewith-bottom-gradient"></div>
      </div>
    </section>
  );
}
