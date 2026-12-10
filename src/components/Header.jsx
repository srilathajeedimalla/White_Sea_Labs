import React, { useEffect, useRef, useState } from 'react';
import { SITE_DATA } from '../config/siteData';
import './Header.css';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? heroEl.offsetHeight - 80 : window.innerHeight * 0.75;
      setIsScrolledPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const activeNavItem = SITE_DATA.navLinks.find((item) => item.label === activeMenu);

  const handleToggleMenu = (label) => {
    setActiveMenu((prev) => (prev === label ? null : label));
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${isScrolledPastHero || activeMenu ? 'is-scrolled' : 'is-transparent'}`}
    >
      <div className="header-inner">
        {/* Left: Brand Logo */}
        <a
          href="#hero"
          className="brand-logo"
          aria-label="WHITE SEA LABS Home"
          onClick={() => setActiveMenu(null)}
        >
          <svg
            className="brand-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.75" />
            <path d="M7 14.5C9 12 11 12 12.5 14C14 16 15.5 15.5 17 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="9" cy="8.5" r="1.25" fill="currentColor" />
          </svg>
          <span className="brand-name">{SITE_DATA.brand.name}</span>
        </a>

        {/* Center: 3 Navigation Elements */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {SITE_DATA.navLinks.map((item) => {
            const isOpen = activeMenu === item.label;
            return (
              <button
                key={item.label}
                type="button"
                className={`nav-trigger ${isOpen ? 'is-open' : ''}`}
                aria-expanded={isOpen}
                onClick={() => handleToggleMenu(item.label)}
              >
                <span>{item.label}</span>
                <svg className="chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            );
          })}
        </nav>

        {/* Right: LOG IN & GET STARTED */}
        <div className="header-actions">
          <a href="#cta" className="login-link" onClick={() => setActiveMenu(null)}>
            LOG IN
          </a>
          <a href="#cta" className="header-cta-btn" onClick={() => setActiveMenu(null)}>
            GET STARTED
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mega-Menu Dropdown Panel */}
      {activeNavItem && (
        <div className="mega-menu-backdrop" onClick={() => setActiveMenu(null)}>
          <div className="mega-menu-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mega-menu-columns">
              {activeNavItem.columns.map((col) => (
                <div key={col.heading} className="mega-col">
                  <div className="mega-col-heading">{col.heading}</div>
                  <ul className="mega-col-list">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="mega-link"
                          onClick={() => setActiveMenu(null)}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {col.subSection && (
                    <div className="mega-sub-section">
                      <div className="mega-col-heading">{col.subSection.heading}</div>
                      <ul className="mega-col-list">
                        {col.subSection.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="mega-link"
                              onClick={() => setActiveMenu(null)}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {col.footerLink && (
                    <a
                      href={col.footerLink.href}
                      className="mega-footer-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      {col.footerLink.label}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {activeNavItem.cards && (
              <div className="mega-menu-cards">
                {activeNavItem.cards.map((card) => (
                  <a
                    key={card.title}
                    href={card.href}
                    className="mega-feature-card"
                    onClick={() => setActiveMenu(null)}
                  >
                    <div className="mega-card-title">{card.title}</div>
                    <div className="mega-card-desc">{card.description}</div>
                    {card.hasPromptPreview && (
                      <div className="mega-ai-pill">
                        <span className="mega-ai-dot" />
                        <span>What site sec|</span>
                      </div>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {SITE_DATA.navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mobile-drawer-footer">
            <a href="#cta" className="mobile-cart" onClick={() => setMobileOpen(false)}>
              LOG IN
            </a>
            <a href="#cta" className="btn-primary mobile-cta" onClick={() => setMobileOpen(false)}>
              GET STARTED
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
