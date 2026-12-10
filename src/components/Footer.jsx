
import React from 'react';
import './Footer.css';

const footerGroups = [
  {
    title: 'Products',
    groups: [
      {
        links: [
          'Website Templates',
          'Websites',
          'Domains',
          'AI Website Builder',
          'Design Intelligence',
          'Online Stores',
          'Services',
          'Invoicing',
          'Scheduling',
          'Content & Memberships',
          'Donations',
          'Payments',
          'Marketing Tools',
          'Professional Email',
          'Feature List',
          'Product Updates',
          'Pricing',
        ],
      },
    ],
  },
  {
    title: 'Solutions',
    groups: [
      {
        links: [
          'Creative Services',
          'Professional Services',
          'Education & Training',
          'Beauty',
          'Sports & Fitness',
          'Health & Wellness',
          'Home Services',
          'Events & Experiences',
          'Charities & Nonprofits',
          'Personal',
        ],
      },
      {
        heading: 'Resources',
        links: [
          'Customer Examples',
          'Website Collection',
          'Extensions',
          'White Sea Labs Blog',
          'Free Tools',
          'Business Name Generator',
          'Logo Maker',
        ],
      },
    ],
  },
  {
    title: 'From White Sea Labs',
    groups: [
      {
        links: [
          'Scheduling',
          'Bio Sites',
          'Email Campaigns',
          'Website Builder for Pros',
        ],
      },
      {
        heading: 'Programs',
        links: [
          'Partner Program',
          'Affiliates',
          'Students',
        ],
      },
      {
        heading: 'Support',
        links: [
          'Help Center',
          'Community',
          'Webinars',
          'Contact Support',
          'Developer Resources',
          'System Status',
        ],
      },
    ],
  },
  {
    title: 'Company',
    groups: [
      {
        links: [
          'About',
          'Careers',
          'Our Brand',
          'Accessibility',
          'Newsroom',
          'Press & Media',
          'Contact Us',
        ],
      },
      {
        heading: 'Follow',
        links: [
          'Instagram',
          'YouTube',
          'LinkedIn',
          'Facebook',
          'X',
        ],
      },
    ],
  },
];

const footerLinks = {
  'Website Templates': '#showcase',
  Websites: '#hero',
  Domains: '#domains',
  'AI Website Builder': '#ai-builder',
  'Design Intelligence': '#ai-builder',
  'Online Stores': '#grow-business',
  Services: '#grow-business',
  Invoicing: '#grow-business',
  Scheduling: '#grow-business',
  'Content & Memberships': '#grow-business',
  Donations: '#grow-business',
  Payments: '#grow-business',
  'Marketing Tools': '#platform-features',
  'Professional Email': '#platform-features',
  'Feature List': '#platform-features',
  'Product Updates': '#platform-features',
  Pricing: '#cta',
  'Creative Services': '#grow-business',
  'Professional Services': '#grow-business',
  'Education & Training': '#grow-business',
  Beauty: '#grow-business',
  'Sports & Fitness': '#grow-business',
  'Health & Wellness': '#grow-business',
  'Home Services': '#grow-business',
  'Events & Experiences': '#grow-business',
  'Charities & Nonprofits': '#grow-business',
  Personal: '#showcase',
  'Customer Examples': '#trusted',
  'Website Collection': '#showcase',
  Extensions: '#platform-features',
  'White Sea Labs Blog': '#showcase',
  'Free Tools': '#domains',
  'Business Name Generator': '#domains',
  'Logo Maker': '#showcase',
  'Help Center': '#support',
  Community: '#support',
  Webinars: '#support',
  'Contact Support': '#support',
  'Developer Resources': '#support',
  'System Status': '#footer',
  About: '#statistics',
  Careers: '#cta',
  'Our Brand': '#footer',
  Accessibility: '#footer',
  Newsroom: '#showcase',
  'Press & Media': '#footer',
  'Contact Us': '#support',
  Instagram: 'https://www.instagram.com/',
  YouTube: 'https://www.youtube.com/',
  LinkedIn: 'https://www.linkedin.com/',
  Facebook: 'https://www.facebook.com/',
  X: 'https://x.com/',
  'Website Builder for Pros': '#platform-features',
  'Partner Program': '#trusted',
  Affiliates: '#trusted',
  Students: '#trusted',
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="reference-footer" id="footer">

      <div className="reference-footer-inner">

        {/* BRAND AREA */}

        <div className="reference-footer-brand">

          <a href="#hero" className="reference-footer-logo">
            <svg
              viewBox="0 0 48 48"
              width="38"
              height="38"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 9L5 19L15 29L25 19L35 9"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M33 39L43 29L33 19L23 29L13 39"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span>WHITE SEA LABS</span>
          </a>

          <h2>A website makes it real</h2>

        </div>

        {/* FOOTER NAVIGATION */}

        <div className="reference-footer-columns">

          {footerGroups.map((column) => (
            <div
              className="reference-footer-column"
              key={column.title}
            >

              <h3 className="reference-footer-heading">
                {column.title}
              </h3>

              {column.groups.map((group, index) => (
                <div
                  className="reference-footer-link-group"
                  key={`${column.title}-${index}`}
                >

                  {group.heading && (
                    <h4 className="reference-footer-subheading">
                      {group.heading}
                    </h4>
                  )}

                  <ul>
                    {group.links.map((label) => (
                      <li key={label}>
                        <a
                          href={footerLinks[label] || '#footer'}
                          className="reference-footer-link"
                          target={
                            label === 'Instagram' ||
                              label === 'YouTube' ||
                              label === 'LinkedIn' ||
                              label === 'Facebook' ||
                              label === 'X'
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            label === 'Instagram' ||
                              label === 'YouTube' ||
                              label === 'LinkedIn' ||
                              label === 'Facebook' ||
                              label === 'X'
                              ? 'noopener noreferrer'
                              : undefined
                          }
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}

            </div>
          ))}

        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="reference-footer-bottom">

        <div className="reference-footer-accreditation">
          <span className="footer-globe-icon">◎</span>
          <p>
            WHITE SEA LABS
            <br />
            Creative digital experiences.
          </p>
        </div>

        <p className="reference-footer-copyright">
          © {currentYear} WHITE SEA LABS. All rights reserved.
          <span> Designed with purpose.</span>
        </p>

      </div>

    </footer>
  );
}
