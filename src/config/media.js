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
        poster: '/assets/images/site/01.jpg',
        label: 'Web Application Development',
      },
      {
        id: 'hero-02',
        src: '/assets/videos/hero/hero-video-02.mp4',
        poster: '/assets/images/site/02.jpg',
        label: 'Mobile App Development',
      },
      {
        id: 'hero-03',
        src: '/assets/videos/hero/hero-video-03.mp4',
        poster: '/assets/images/site/03.jpg',
        label: 'AI Agents',
      },
      {
        id: 'hero-04',
        src: '/assets/videos/hero/hero-video-04.mp4',
        poster: '/assets/images/site/04.jpg',
        label: 'AI Automations',
      },
      {
        id: 'hero-05',
        src: '/assets/videos/hero/hero-video-05.mp4',
        poster: '/assets/images/site/05.jpg',
        label: 'SEO & AEO Analytics',
      },
    ],
    rotationIntervalMs: 7000,
  },

  gallery: [
    {
      id: 'gallery-01',
      src: '/assets/images/site/06.jpg',
      alt: 'Abstract color gradients and digital light',
      title: 'Collaborative web experience',
      category: 'WEB APPLICATIONS',
      accent: '#E8DED2',
    },
    {
      id: 'gallery-02',
      src: '/assets/images/site/07.jpg',
      alt: 'Abstract geometric forms in a digital composition',
      title: 'Commerce experience',
      category: 'WEB APPLICATIONS',
      accent: '#D9C8B1',
    },
    {
      id: 'gallery-03',
      src: '/assets/images/site/08.jpg',
      alt: 'Sculptural steel architecture with repeating lines',
      title: 'Content-led experience',
      category: 'DIGITAL EXPERIENCES',
      accent: '#EAE6DF',
    },
    {
      id: 'gallery-04',
      src: '/assets/images/site/09.jpg',
      alt: 'Geometric architectural forms in soft tones',
      title: 'Service business website',
      category: 'WEB APPLICATIONS',
      accent: '#C9B7A0',
    },
    {
      id: 'gallery-05',
      src: '/assets/images/site/10.jpg',
      alt: 'Cloud-like abstract forms against a muted sky',
      title: 'Creative portfolio',
      category: 'DIGITAL EXPERIENCES',
      accent: '#DDD5C7',
    },
  ],

  madeWithGallery: [
    '/assets/images/site/11.jpg',
    '/assets/images/site/12.jpg',
    '/assets/images/site/13.jpg',
    '/assets/images/site/14.jpg',
    '/assets/images/site/15.jpg',
    '/assets/images/site/16.jpg',
    '/assets/images/site/17.jpg',
    '/assets/images/site/18.jpg',
    '/assets/images/site/19.jpg',
    '/assets/images/site/20.jpg',
    '/assets/images/site/21.jpg',
    '/assets/images/site/22.jpg',
    '/assets/images/site/23.jpg',
    '/assets/images/site/24.jpg',
    '/assets/images/site/25.jpg',
  ],

  businessCategories: [
    {
      id: 'web-applications',
      label: 'Web Apps',
      src: '/assets/images/site/26.jpg',
      alt: 'Blue and green light reflected across a digital structure',
      title: 'Web Application Development',
      subtitle: 'Custom platforms and tools shaped around your users, operations, and goals.',
    },
    {
      id: 'mobile-apps',
      label: 'Mobile Apps',
      src: '/assets/images/site/27.jpg',
      alt: 'Close-up of a detailed electronic circuit board',
      title: 'Mobile App Development',
      subtitle: 'Mobile experiences designed around your product and the people who use it.',
    },
    {
      id: 'ai-agents',
      label: 'AI Agents',
      src: '/assets/images/site/28.jpg',
      alt: 'Abstract luminous geometric technology',
      title: 'AI Agents',
      subtitle: 'Task-focused assistants planned around your knowledge, systems, and guardrails.',
    },
    {
      id: 'ai-automations',
      label: 'AI Automations',
      src: '/assets/images/site/29.jpg',
      alt: 'Vintage computer equipment in a quiet interior',
      title: 'AI Automations',
      subtitle: 'Connect recurring tasks and business systems to reduce manual handoffs.',
    },
    {
      id: 'seo-aeo',
      label: 'SEO & AEO',
      src: '/assets/images/site/30.jpg',
      alt: 'Abstract warm-toned digital light',
      title: 'SEO & AEO Optimization',
      subtitle: 'Improve how search and answer engines understand and surface your website.',
    },
  ],

  features: [
    {
      id: 'project-discovery',
      title: 'Project Discovery',
      description: 'Clarify the audience, use cases, and success criteria before build work begins.',
      src: '/assets/images/site/31.jpg',
      alt: 'Minimal office lounge with a sculptural chair',
    },
    {
      id: 'interactive-prototyping',
      title: 'Interactive Prototyping',
      description: 'Use testable concepts to validate direction before committing to a full build.',
      mediaType: 'video',
      videoSrc: '/assets/videos/features/01-floating-digital-product-motion.mp4',
      src: '/assets/images/site/32.jpg',
      alt: 'Modern office facade illuminated at night',
    },
    {
      id: 'system-integrations',
      title: 'System Integrations',
      description: 'Map existing tools and data flows before shaping integrations for the project.',
      src: '/assets/images/site/33.jpg',
      alt: 'Warm interior wall and lamp casting soft light',
    },
    {
      id: 'technical-foundations',
      title: 'Technical Foundations',
      description: 'Choose architecture and infrastructure to fit the product’s needs and constraints.',
      src: '/assets/images/site/34.jpg',
      alt: 'Quiet office corridor with glass doors',
    },
    {
      id: 'web-app-development',
      title: 'Web Application Development',
      description: 'Build custom features, interfaces, and business logic around defined user needs.',
      src: '/assets/images/site/35.jpg',
      alt: 'Interior lounge with a long seating area',
    },
    {
      id: 'mobile-experiences',
      title: 'Mobile Experiences',
      description: 'Design and develop mobile products around real-world use.',
      src: '/assets/images/site/36.jpg',
      alt: 'Mountain range beneath a clear sky',
    },
    {
      id: 'experience-review',
      title: 'Experience Review',
      description: 'Review key flows across devices and identify friction before launch.',
      src: '/assets/images/site/37.jpg',
      alt: 'Rugged mountain ridges and open slopes',
    },
    {
      id: 'analytics-measurement',
      title: 'Analytics & Measurement',
      description: 'Use meaningful measures to understand performance and guide improvements.',
      src: '/assets/images/site/38.jpg',
      alt: 'Mountain valley framed by forested slopes',
    },
    {
      id: 'workflow-design',
      title: 'Workflow Design',
      description: 'Map recurring tasks and handoffs before deciding what to automate.',
      src: '/assets/images/site/39.jpg',
      alt: 'Circuit pathways seen in a close-up digital composition',
    },
    {
      id: 'search-ready-content',
      title: 'Search-Ready Content',
      description: 'Structure useful content around real questions and clear answers.',
      src: '/assets/images/site/40.jpg',
      alt: 'Colorful abstract forms and light',
    },
  ],

  aiServices: {
    leftVideoSrc: '/assets/videos/ai/02-ai-prompt-typing.mp4',
    leftPosterSrc: '/assets/images/site/41.jpg',
    rightVideoSrc: '/assets/videos/ai/03-website-template-montage.mp4',
    rightPosterSrc: '/assets/images/site/42.jpg',
  },

  trustedBusinesses: [
    {
      id: 'trusted-01',
      src: '/assets/images/site/43.jpg',
      name: 'Oakhaven Ceramics',
      handle: '@oakhaven',
    },
    {
      id: 'trusted-02',
      src: '/assets/images/site/44.jpg',
      name: 'Vespera Sound',
      handle: '@vesperasound',
    },
    {
      id: 'trusted-03',
      src: '/assets/images/site/45.jpg',
      name: 'Kuroki Architecture',
      handle: '@kuroki.arch',
    },
    {
      id: 'trusted-04',
      src: '/assets/images/site/46.jpg',
      name: 'Lumen Editorial',
      handle: '@lumeneditorial',
    },
  ],

  showcase: [
    {
      id: 'showcase-01',
      src: '/assets/images/site/47.jpg',
      title: 'Solstice Magazine',
      category: 'Publishing',
      size: 'large',
      rotation: -2.5,
    },
    {
      id: 'showcase-02',
      src: '/assets/images/site/48.jpg',
      title: 'Boreal Goods',
      category: 'Commerce',
      size: 'medium',
      rotation: 2,
    },
    {
      id: 'showcase-03',
      src: '/assets/images/site/49.jpg',
      title: 'Clara Vance Studio',
      category: 'Portfolio',
      size: 'small',
      rotation: -1.5,
    },
    {
      id: 'showcase-04',
      src: '/assets/images/site/50.jpg',
      title: 'Terra & Clay',
      category: 'Craft',
      size: 'medium',
      rotation: 1.8,
    },
    {
      id: 'showcase-05',
      src: '/assets/images/site/51.jpg',
      title: 'Monolith Audio',
      category: 'Hardware',
      size: 'large',
      rotation: -1.2,
    },
    {
      id: 'showcase-06',
      src: '/assets/images/site/52.jpg',
      title: 'Forma Collective',
      category: 'Design',
      size: 'small',
      rotation: 2.4,
    },
  ],

};
