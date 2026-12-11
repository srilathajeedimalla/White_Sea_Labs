/**
 * Centralized Media Configuration for WHITE SEA LABS
 *
 * Replace any image or video by updating the file in `public/assets/...`
 * or by changing the path/order in this configuration file.
 */

export const MEDIA = {
  hero: {
    videos: [
      {
        id: 'hero-01',
        src: '/assets/videos/hero/hero-video-01.mp4',
        label: 'Web Application Development',
      },
      {
        id: 'hero-02',
        src: '/assets/videos/hero/hero-video-02.mp4',
        label: 'Mobile App Development',
      },
      {
        id: 'hero-03',
        src: '/assets/videos/hero/hero-video-03.mp4',
        label: 'AI Agents',
      },
      {
        id: 'hero-04',
        src: '/assets/videos/hero/hero-video-04.mp4',
        label: 'AI Automations',
      },
      {
        id: 'hero-05',
        src: '/assets/videos/hero/hero-video-05.mp4',
        label: 'SEO & AEO Analytics',
      },
    ],
    rotationIntervalMs: 7000,
  },

  gallery: [
    {
      id: 'gallery-01',
      src: '/assets/images/gallery/gallery-01.jpg',
      alt: 'Minimalist architecture studio website preview',
      title: 'Kanso Studio',
      category: 'Architecture',
      accent: '#E8DED2',
    },
    {
      id: 'gallery-02',
      src: '/assets/images/gallery/gallery-02.jpg',
      alt: 'Botanical skincare e-commerce storefront preview',
      title: 'Sora Botanicals',
      category: 'Online Store',
      accent: '#D9C8B1',
    },
    {
      id: 'gallery-03',
      src: '/assets/images/gallery/gallery-03.jpg',
      alt: 'Editorial photography portfolio website preview',
      title: 'Maren Lindqvist',
      category: 'Portfolio',
      accent: '#EAE6DF',
    },
    {
      id: 'gallery-04',
      src: '/assets/images/gallery/gallery-04.jpg',
      alt: 'Artisan coffee roastery and subscription preview',
      title: 'Nordic Roast',
      category: 'Hospitality',
      accent: '#C9B7A0',
    },
    {
      id: 'gallery-05',
      src: '/assets/images/gallery/gallery-05.jpg',
      alt: 'Contemporary design agency website preview',
      title: 'Atelier Vesper',
      category: 'Agency',
      accent: '#DDD5C7',
    },
  ],

  madeWithGallery: [
    '/assets/images/made-with/made-01.jpg',
    '/assets/images/made-with/made-02.jpg',
    '/assets/images/made-with/made-03.jpg',
    '/assets/images/made-with/made-04.jpg',
    '/assets/images/made-with/made-05.jpg',
    '/assets/images/made-with/made-06.jpg',
    '/assets/images/made-with/made-07.jpg',
    '/assets/images/made-with/made-08.jpg',
    '/assets/images/made-with/made-09.jpg',
    '/assets/images/made-with/made-10.jpg',
    '/assets/images/made-with/made-11.jpg',
    '/assets/images/made-with/made-12.jpg',
    '/assets/images/made-with/made-13.jpg',
    '/assets/images/made-with/made-14.jpg',
    '/assets/images/made-with/made-15.jpg',
  ],

  businessCategories: [
    {
      id: 'services',
      label: 'Services',
      src: '/assets/images/business/business-01.jpg',
      alt: 'Services website preview',
      title: 'Offer services',
      subtitle: 'Promote your experiences and offerings, collect attendee information, and get paid for your work.',
    },
    {
      id: 'online-store',
      label: 'Online Store',
      src: '/assets/images/business/business-02.jpg',
      alt: 'Online store website preview',
      title: 'Sell products',
      subtitle: 'Merchandise your products, manage orders and shipping, and grow your online store.',
    },
    {
      id: 'invoicing',
      label: 'Invoicing',
      src: '/assets/images/business/business-03.jpg',
      alt: 'Client invoicing website preview',
      title: 'Send invoices',
      subtitle: 'Create professional proposals and invoices to manage payments and client relationships.',
    },
    {
      id: 'scheduling',
      label: 'Scheduling',
      src: '/assets/images/business/business-04.jpg',
      alt: 'Appointment scheduling website preview',
      title: 'Book appointments',
      subtitle: 'Allow customers to book appointments, manage availability, and receive confirmations.',
    },
    {
      id: 'donations',
      label: 'Donations',
      src: '/assets/images/business/business-05.jpg',
      alt: 'Donations and fundraising website preview',
      title: 'Accept donations',
      subtitle: 'Create fundraising campaigns and make it easy for supporters to contribute.',
    },
    {
      id: 'memberships',
      label: 'Memberships',
      src: '/assets/images/business/business-06.jpg',
      alt: 'Memberships community website preview',
      title: 'Build memberships',
      subtitle: 'Build a community with exclusive content, subscriptions, and member-only experiences.',
    },
    {
      id: 'blog',
      label: 'Blog',
      src: '/assets/images/business/business-07.jpg',
      alt: 'Editorial blog website preview',
      title: 'Publish a blog',
      subtitle: 'Publish articles, share ideas, and grow your online audience.',
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      src: '/assets/images/business/business-08.jpg',
      alt: 'Creative portfolio website preview',
      title: 'Showcase your portfolio',
      subtitle: 'Showcase your work, highlight projects, and connect with potential clients.',
    },
  ],

  features: [
    {
      id: 'website-editing',
      title: 'Website Editing',
      description: 'Easily customize every design detail with our next-generation drag-and-drop editor.',
      src: '/assets/images/features/feature-01.jpg',
    },
    {
      id: 'design-intelligence',
      title: 'Design Intelligence',
      description: 'Your AI creative partner to generate designs, images, and content tailored just for you.',
      mediaType: 'video',
      videoSrc: '/assets/videos/features/01-floating-digital-product-motion.mp4',
      src: '/assets/images/features/feature-02.jpg',
    },
    {
      id: 'business-email',
      title: 'Business Email',
      description: 'Make your business official with Business Email from Google Workspace.',
      src: '/assets/images/features/feature-03.jpg',
    },
    {
      id: 'domains',
      title: 'Domains',
      description: 'Register your dream domain. Free WHOIS privacy, SSL, and premium DNS included.',
      src: '/assets/images/features/feature-04.jpg',
    },
    {
      id: 'search-ai-optimization',
      title: 'Search & AI Optimization',
      description: 'Increase traffic from search and AI platforms with built-in SEO and AI site auditing tools.',
      src: '/assets/images/features/feature-05.jpg',
    },
    {
      id: 'contacts',
      title: 'Contacts',
      description: 'Capture, store, and segment your audience to create personalized marketing campaigns.',
      src: '/assets/images/features/feature-06.jpg',
    },
    {
      id: 'email-campaigns',
      title: 'Email Campaigns',
      description: 'Beautiful, intuitive email marketing tools to grow your audience and amplify your brand.',
      src: '/assets/images/features/feature-07.jpg',
    },
    {
      id: 'extensions',
      title: 'Extensions',
      description: 'Streamline shipping, inventory, marketing, and finance with powerful third-party extensions.',
      src: '/assets/images/features/feature-08.jpg',
    },
    {
      id: 'payments',
      title: 'White Sea Labs Payments',
      description: 'Accept multiple payment options, manage transactions, and accelerate payouts.',
      src: '/assets/images/features/feature-09.jpg',
    },
    {
      id: 'analytics',
      title: 'Analytics',
      description: "Track your website's performance with key traffic and ecommerce metrics.",
      src: '/assets/images/features/feature-010.jpg',
    },
  ],

  aiBuilder: {
    previewSrc: '/assets/images/ai/ai-preview-01.jpg',
    previewAlt: 'AI Website Builder generated layout preview',
    leftVideoSrc: '/assets/videos/ai/02-ai-prompt-typing.mp4',
    leftPosterSrc: '/assets/images/ai/ai-intro-01.jpg',
    rightVideoSrc: '/assets/videos/ai/03-website-template-montage.mp4',
    rightPosterSrc: '/assets/images/ai/ai-intro-02.jpg',
  },

  trustedBusinesses: [
    {
      id: 'trusted-01',
      src: '/assets/images/trusted/trusted-01.jpg',
      name: 'Oakhaven Ceramics',
      handle: '@oakhaven',
    },
    {
      id: 'trusted-02',
      src: '/assets/images/trusted/trusted-02.jpg',
      name: 'Vespera Sound',
      handle: '@vesperasound',
    },
    {
      id: 'trusted-03',
      src: '/assets/images/trusted/trusted-03.jpg',
      name: 'Kuroki Architecture',
      handle: '@kuroki.arch',
    },
    {
      id: 'trusted-04',
      src: '/assets/images/trusted/trusted-04.jpg',
      name: 'Lumen Editorial',
      handle: '@lumeneditorial',
    },
  ],

  showcase: [
    {
      id: 'showcase-01',
      src: '/assets/images/showcase/showcase-01.jpg',
      title: 'Solstice Magazine',
      category: 'Publishing',
      size: 'large',
      rotation: -2.5,
    },
    {
      id: 'showcase-02',
      src: '/assets/images/showcase/showcase-02.jpg',
      title: 'Boreal Goods',
      category: 'Commerce',
      size: 'medium',
      rotation: 2,
    },
    {
      id: 'showcase-03',
      src: '/assets/images/showcase/showcase-03.jpg',
      title: 'Clara Vance Studio',
      category: 'Portfolio',
      size: 'small',
      rotation: -1.5,
    },
    {
      id: 'showcase-04',
      src: '/assets/images/showcase/showcase-04.jpg',
      title: 'Terra & Clay',
      category: 'Craft',
      size: 'medium',
      rotation: 1.8,
    },
    {
      id: 'showcase-05',
      src: '/assets/images/showcase/showcase-05.jpg',
      title: 'Monolith Audio',
      category: 'Hardware',
      size: 'large',
      rotation: -1.2,
    },
    {
      id: 'showcase-06',
      src: '/assets/images/showcase/showcase-06.jpg',
      title: 'Forma Collective',
      category: 'Design',
      size: 'small',
      rotation: 2.4,
    },
  ],

  tutorial: {
    videoSrc: '/assets/videos/tutorials/tutorial-placeholder.mp4',
    posterSrc: '/assets/images/tutorial/tutorial-poster.jpg',
  },
};
