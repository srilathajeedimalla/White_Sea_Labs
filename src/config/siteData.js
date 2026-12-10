/**
 * Centralized Site Data & Editable Statistics for WHITE SEA LABS
 *
 * NOTE: Statistics below are replaceable demo values. Update them here
 * when actual White Sea Labs business figures are ready.
 */

export const SITE_DATA = {
  brand: {
    name: 'WHITE SEA LABS',
    tagline: 'A website makes it real.',
    copyright: `© ${new Date().getFullYear()} WHITE SEA LABS. All rights reserved.`,
  },

  navLinks: [
    {
      label: 'PRODUCTS',
      href: '#platform-features',
      columns: [
        {
          heading: 'WEBSITE',
          links: [
            { label: 'Websites', href: '#hero' },
            { label: 'Website Templates', href: '#showcase' },
            { label: 'AI Website Builder', href: '#ai-builder' },
            { label: 'Design Intelligence', href: '#ai-builder' },
            { label: 'Ecommerce', href: '#grow-business' },
            { label: 'Portfolios', href: '#showcase' },
            { label: 'Blogs', href: '#grow-business' },
            { label: 'Analytics', href: '#platform-features' },
          ],
          footerLink: { label: 'View All Features', href: '#platform-features' },
        },
        {
          heading: 'BUSINESS',
          links: [
            { label: 'Services', href: '#grow-business' },
            { label: 'Online Stores', href: '#grow-business' },
            { label: 'Invoicing', href: '#grow-business' },
            { label: 'Scheduling', href: '#grow-business' },
            { label: 'Limited Releases', href: '#grow-business' },
            { label: 'Content & Memberships', href: '#grow-business' },
            { label: 'Donations', href: '#grow-business' },
            { label: 'Financial Solutions', href: '#platform-features' },
          ],
        },
        {
          heading: 'MARKETING',
          links: [
            { label: 'Marketing Tools', href: '#platform-features' },
            { label: 'Email Campaigns', href: '#platform-features' },
            { label: 'SMS Campaigns', href: '#platform-features' },
            { label: 'SEO Tools', href: '#platform-features' },
            { label: 'AI Visibility', href: '#ai-builder' },
            { label: 'Free Tools', href: '#domains' },
          ],
          subSection: {
            heading: 'BUSINESS TOOLS',
            links: [
              { label: 'Domain Search', href: '#domains' },
              { label: 'Domain Transfer', href: '#domains' },
              { label: 'Business Email', href: '#platform-features' },
            ],
          },
        },
      ],
      cards: [
        {
          title: 'Build with AI',
          description: 'Create a personalized website with ease',
          href: '#ai-builder',
          hasPromptPreview: true,
        },
        {
          title: 'White Sea Labs for Pros',
          description: 'Powerful enough for pros, easy enough for clients',
          href: '#trusted',
        },
        {
          title: 'Circle',
          description: 'The partner program for freelancers and agencies',
          href: '#showcase',
        },
      ],
    },
    {
      label: 'SOLUTIONS',
      href: '#grow-business',
      columns: [
        {
          heading: 'BY INDUSTRY',
          links: [
            { label: 'Creative Services', href: '#grow-business' },
            { label: 'Professional Services', href: '#grow-business' },
            { label: 'Education & Training', href: '#grow-business' },
            { label: 'Beauty', href: '#grow-business' },
            { label: 'Sports & Fitness', href: '#grow-business' },
          ],
        },
        {
          heading: 'MORE INDUSTRIES',
          links: [
            { label: 'Health & Wellness', href: '#grow-business' },
            { label: 'Home Services', href: '#grow-business' },
            { label: 'Events & Experiences', href: '#grow-business' },
            { label: 'Charities & Nonprofits', href: '#grow-business' },
            { label: 'Personal Websites', href: '#showcase' },
          ],
        },
      ],
      cards: [
        {
          title: 'Start Your Trial',
          description: 'Launch your site with no credit card required',
          href: '#cta',
        },
        {
          title: 'Made with White Sea Labs',
          description: 'Explore real websites built on the platform',
          href: '#showcase',
        },
      ],
    },
    {
      label: 'RESOURCES',
      href: '#how-to-build',
      columns: [
        {
          heading: 'LEARN & SUPPORT',
          links: [
            { label: 'Help Center', href: '#support' },
            { label: 'Tutorials', href: '#how-to-build' },
            { label: 'Blog', href: '#showcase' },
            { label: 'Customer Support', href: '#support' },
            { label: 'Frequently Asked Questions', href: '#faq' },
          ],
        },
        {
          heading: 'INSPIRATION',
          links: [
            { label: 'Made with White Sea Labs', href: '#showcase' },
            { label: 'Trusted Entrepreneurs', href: '#trusted' },
            { label: 'AI Website Builder', href: '#ai-builder' },
          ],
        },
      ],
      cards: [
        {
          title: 'How to Build a Website',
          description: 'Step-by-step video guide to launching your site',
          href: '#how-to-build',
        },
        {
          title: '24/7 Support',
          description: 'Get help whenever you need it',
          href: '#support',
        },
      ],
    },
  ],

  // Editable statistics for the Black Statistics Section
  // (Replaceable demo values)
  statistics: {
    intro: 'Join millions of entrepreneurs who run their business on White Sea Labs.',
    items: [
      {
        id: 'entrepreneurs',
        target: 14,
        suffix: 'M+',
        prefix: '',
        label: 'Entrepreneurs Served',
      },
      {
        id: 'earned',
        target: 36,
        suffix: 'B+',
        prefix: '$',
        label: 'Earned by Entrepreneurs',
      },
      {
        id: 'countries',
        target: 200,
        suffix: '+',
        prefix: '',
        label: 'Countries & Territories',
      },
    ],
  },

  domainSuggestions: [
    'whitesealabs.studio',
    'yourbrand.com',
    'atelier-north.co',
    'monolith.design',
    'lumencraft.shop',
  ],

  tutorialSteps: [
    {
      step: '01',
      title: 'Choose a starting point',
      description: 'Select an editorial template or let our AI Builder generate a tailored layout in seconds.',
    },
    {
      step: '02',
      title: 'Customize your design',
      description: 'Refine typography, color palettes, and fluid grid sections with our intuitive visual editor.',
    },
    {
      step: '03',
      title: 'Add commerce & tools',
      description: 'Connect your domain, launch an online store, or enable client scheduling and invoicing.',
    },
    {
      step: '04',
      title: 'Publish to the world',
      description: 'Go live with built-in performance, responsive scaling, and 24/7 customer support.',
    },
  ],

  faqs: [
    {
      id: 'faq-1',
      question: 'How do I create a website?',
      answer:
        'Start by choosing a professionally designed template or answering a few prompts in our AI Builder. From there, customize your pages, upload your media, connect a domain, and publish with one click.',
    },
    {
      id: 'faq-2',
      question: 'Can I customize website templates?',
      answer:
        'Yes. Every White Sea Labs template is completely flexible. You can adjust typography, color palettes, section layouts, spacing, and animations without writing code.',
    },
    {
      id: 'faq-3',
      question: 'Can I use my own domain?',
      answer:
        'You can register a new domain directly through White Sea Labs or connect an existing domain you already own.',
    },
    {
      id: 'faq-4',
      question: 'Can I build an online store?',
      answer:
        'Yes. White Sea Labs includes full e-commerce capabilities—product catalogs, inventory tracking, secure checkout, subscriptions, and digital downloads.',
    },
    {
      id: 'faq-5',
      question: 'Does White Sea Labs provide AI website building?',
      answer:
        'Yes. Our AI Website Builder helps you go from an initial idea to a structured, styled website draft complete with tailored layouts and copy suggestions.',
    },
    {
      id: 'faq-6',
      question: 'Can I edit my website after publishing?',
      answer:
        'Absolutely. You can update text, swap images and videos, add new pages, or redesign sections anytime—even after your site is live.',
    },
  ],

  footerColumns: [
    {
      title: 'Products',
      links: [
        { label: 'Website Builder', href: '#hero' },
        { label: 'AI Builder', href: '#ai-builder' },
        { label: 'Templates', href: '#showcase' },
        { label: 'Website Editor', href: '#platform-features' },
        { label: 'Online Store', href: '#grow-business' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { label: 'Business', href: '#grow-business' },
        { label: 'Portfolio', href: '#showcase' },
        { label: 'Services', href: '#grow-business' },
        { label: 'Creative Studios', href: '#trusted' },
        { label: 'Education', href: '#grow-business' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Help Center', href: '#support' },
        { label: 'Tutorials', href: '#how-to-build' },
        { label: 'Blog', href: '#showcase' },
        { label: 'Guides', href: '#how-to-build' },
        { label: 'Customer Support', href: '#support' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#statistics' },
        { label: 'Contact', href: '#support' },
        { label: 'Careers', href: '#cta' },
        { label: 'Privacy Policy', href: '#footer' },
        { label: 'Terms & Conditions', href: '#footer' },
      ],
    },
  ],
};
