
import React from 'react';
import { MEDIA } from '../config/media';
import './MadeWithSection.css';

export default function MadeWithSection() {
  const cards = [
    ...MEDIA.gallery,
    ...MEDIA.gallery,
    ...MEDIA.gallery,
  ].map((item, index) => ({
    ...item,
    src: MEDIA.madeWithGallery[index],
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
            CREATIVE DIGITAL EXPERIENCES
          </p>

          <h2>
            Made with
            <span> White Sea Labs</span>
          </h2>

          <p className="madewith-description">
            Ideas transformed into exceptional digital experiences.
          </p>
        </div>

        <div className="madewith-bottom-gradient"></div>
      </div>
    </section>
  );
}
