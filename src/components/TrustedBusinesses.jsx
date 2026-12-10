import React from 'react';
import { MEDIA } from '../config/media';
import { useInView } from '../hooks/useInView';
import './TrustedBusinesses.css';

export default function TrustedBusinesses() {
  const [ref, isVisible] = useInView();

  return (
    <section id="trusted" ref={ref} className="trusted-section">
      <div className="container">
        <div className={`trusted-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="trusted-avatars" aria-hidden="true">
            {MEDIA.trustedBusinesses.map((biz, idx) => (
              <div key={biz.id} className="trusted-avatar" style={{ zIndex: 10 - idx }}>
                <img src={biz.src} alt="" />
              </div>
            ))}
          </div>
          <h2 className="trusted-title">Trusted by 14 millions of entrepreneurs worldwide</h2>
        </div>
      </div>
    </section>
  );
}
