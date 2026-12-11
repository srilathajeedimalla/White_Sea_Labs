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
      alt: 'Illustrative architecture website interface concept',
      title: 'Editorial web experience',
      category: 'WEB APPLICATIONS',
      accent: '#E8DED2',
    },
    {
      id: 'gallery-02',
      src: '/assets/images/gallery/gallery-02.jpg',
      alt: 'Illustrative online storefront interface concept',
      title: 'Commerce experience',
      category: 'WEB APPLICATIONS',
      accent: '#D9C8B1',
    },
    {
      id: 'gallery-03',
      src: '/assets/images/gallery/gallery-03.jpg',
      alt: 'Illustrative editorial portfolio interface concept',
      title: 'Content-led experience',
      category: 'DIGITAL EXPERIENCES',
      accent: '#EAE6DF',
    },
    {
      id: 'gallery-04',
      src: '/assets/images/gallery/gallery-04.jpg',
      alt: 'Illustrative hospitality website interface concept',
      title: 'Service business website',
      category: 'WEB APPLICATIONS',
      accent: '#C9B7A0',
    },
    {
      id: 'gallery-05',
      src: '/assets/images/gallery/gallery-05.jpg',
      alt: 'Illustrative creative studio website interface concept',
      title: 'Creative portfolio',
      category: 'DIGITAL EXPERIENCES',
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
      id: 'web-applications',
      label: 'Web Apps',
      src: '/assets/images/business/business-01.jpg',
      alt: 'Product team collaborating around a web application interface',
      title: 'Web Application Development',
      subtitle: 'Custom platforms and tools shaped around your users, operations, and goals.',
    },
    {
      id: 'mobile-apps',
      label: 'Mobile Apps',
      src: '/assets/images/business/business-03.jpg',
      alt: 'Smartphone showing a mobile app interface',
      title: 'Mobile App Development',
      subtitle: 'Mobile experiences designed around your product and the people who use it.',
    },
    {
      id: 'ai-agents',
      label: 'AI Agents',
      src: '/assets/images/ai/ai-preview-01.jpg',
      alt: 'AI assistant interface concept',
      title: 'AI Agents',
      subtitle: 'Task-focused assistants planned around your knowledge, systems, and guardrails.',
    },
    {
      id: 'ai-automations',
      label: 'AI Automations',
      src: '/assets/images/features/feature-08.jpg',
      alt: 'Connected technology representing automated systems',
      title: 'AI Automations',
      subtitle: 'Connect recurring tasks and business systems to reduce manual handoffs.',
    },
    {
      id: 'seo-aeo',
      label: 'SEO & AEO',
      src: '/assets/images/features/feature-05.jpg',
      alt: 'Search visibility analytics dashboard concept',
      title: 'SEO & AEO Optimization',
      subtitle: 'Improve how search and answer engines understand and surface your website.',
    },
  ],

  features: [
    {
      id: 'project-discovery',
      title: 'Project Discovery',
      description: 'Clarify the audience, use cases, and success criteria before build work begins.',
      src: '/assets/images/features/feature-01.jpg',
    },
    {
      id: 'interactive-prototyping',
      title: 'Interactive Prototyping',
      description: 'Use testable concepts to validate direction before committing to a full build.',
      mediaType: 'video',
      videoSrc: '/assets/videos/features/01-floating-digital-product-motion.mp4',
      src: '/assets/images/features/feature-02.jpg',
    },
    {
      id: 'system-integrations',
      title: 'System Integrations',
      description: 'Map existing tools and data flows before shaping integrations for the project.',
      src: '/assets/images/features/feature-03.jpg',
    },
    {
      id: 'technical-foundations',
      title: 'Technical Foundations',
      description: 'Choose architecture and infrastructure to fit the product’s needs and constraints.',
      src: '/assets/images/features/feature-04.jpg',
    },
    {
      id: 'web-app-development',
      title: 'Web Application Development',
      description: 'Build custom features, interfaces, and business logic around defined user needs.',
      src: '/assets/images/features/feature-06.jpg',
    },
    {
      id: 'mobile-experiences',
      title: 'Mobile Experiences',
      description: 'Design and develop mobile products around real-world use.',
      src: '/assets/images/features/feature-07.jpg',
    },
    {
      id: 'experience-review',
      title: 'Experience Review',
      description: 'Review key flows across devices and identify friction before launch.',
      src: '/assets/images/features/feature-09.jpg',
    },
    {
      id: 'analytics-measurement',
      title: 'Analytics & Measurement',
      description: 'Use meaningful measures to understand performance and guide improvements.',
      src: '/assets/images/features/feature-010.jpg',
    },
    {
      id: 'workflow-design',
      title: 'Workflow Design',
      description: 'Map recurring tasks and handoffs before deciding what to automate.',
      src: '/assets/images/business/business-04.jpg',
    },
    {
      id: 'search-ready-content',
      title: 'Search-Ready Content',
      description: 'Structure useful content around real questions and clear answers.',
      src: '/assets/images/business/business-07.jpg',
    },
  ],

  aiServices: {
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
