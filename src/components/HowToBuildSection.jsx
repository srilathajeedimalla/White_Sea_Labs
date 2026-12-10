
import React, { useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import './HowToBuildSection.css';

export default function HowToBuildSection() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((current) =>
      current === section ? null : section
    );
  };

  const sections = [
    {
      id: 'how-to-build',
      title: 'How to build a website',
    },
    {
      id: 'faq',
      title: 'Frequently asked questions',
    },
    {
      id: 'support',
      title: '24/7 Support',
    },
  ];

  return (
    <section className="bottom-accordion-section">
      <div className="bottom-accordion-container">

        {sections.map((section) => {
          const isOpen = openSection === section.id;

          return (
            <div
              className={`bottom-accordion-item ${isOpen ? 'is-open' : ''
                }`}
              key={section.id}
              id={`${section.id}-accordion`}
            >
              <button
                className="bottom-accordion-trigger"
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                aria-controls={`${section.id}-content`}
              >
                <span>{section.title}</span>

                <span className="bottom-accordion-icon">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <div
                id={`${section.id}-content`}
                className="bottom-accordion-content"
                hidden={!isOpen}
              >

                {section.id === 'how-to-build' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      Go from an initial concept to a live,
                      responsive website with White Sea Labs.
                    </p>

                    <div className="accordion-steps">
                      {SITE_DATA.tutorialSteps.map((item) => (
                        <div
                          className="accordion-step"
                          key={item.step}
                        >
                          <span className="accordion-step-number">
                            {item.step}
                          </span>

                          <div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.id === 'faq' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      Everything you need to know about
                      building and growing with White Sea Labs.
                    </p>

                    <div className="accordion-faq-list">
                      {SITE_DATA.faqs.map((item) => (
                        <div
                          className="accordion-faq-item"
                          key={item.id}
                        >
                          <h3>{item.question}</h3>
                          <p>{item.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.id === 'support' && (
                  <div className="accordion-inner-content">
                    <p className="accordion-intro">
                      Get the help you need to build and grow
                      your online presence.
                    </p>

                    <div className="accordion-support-actions">
                      <a href="#faq-accordion">
                        Visit Help Center →
                      </a>

                      <a href="#footer">
                        Contact White Sea Labs →
                      </a>
                    </div>
                  </div>
                )}

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
