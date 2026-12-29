export interface FloatingCard {
  id: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  title: string;
}

export interface ApproachStep {
  number: string;
  label: string;
  title: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

export const brandInfo = {
  name: 'AISKIN',
  tagline: 'AESTHETICS & ANTI-AGING',
  ctaLabel: 'BOOK CONSULTATION',
  ctaTo: '/contact',
  phonePrimary: '+91 99404 42496',
  phonePrimaryHref: 'tel:+919940442496',
  phoneSecondary: '+91 95662 25444',
  phoneSecondaryHref: 'tel:+919566225444',
  email: 'aiskinclinic24@gmail.com',
  emailHref: 'mailto:aiskinclinic24@gmail.com',
  instagram: 'https://instagram.com/aiskinclinic',
  instagramHandle: '@aiskinclinic',
  navLinks: [
    { label: 'HOME', to: '/' },
    { label: 'SERVICES', to: '#services', hasDropdown: true },
    { label: 'ABOUT US', to: '/about' },
    { label: 'CONTACT US', to: '/contact' },
  ] satisfies NavLinkItem[],
  servicesDropdown: ['Skin', 'Hair', 'Injectables', 'Laser', 'Wellness'],
};

export const aboutData = {
  hero: {
    eyebrow: '7 YEARS OF CLINICAL AESTHETIC EXPERIENCE',
    headlineLine1: 'Where Expertise Meets',
    headlineAccent: 'Compassion.',
    subtitle:
      'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    primaryImage: '/about/hero-reception.jpg',
    primaryImageAlt: 'AISkin Aesthetics & Anti-Aging clinic reception area',
    badgeText: '7 YEARS • CLINICAL AESTHETICS • ',
    badgeCenter: '7+',
    floatingCards: [
      { id: 'assessment', label: 'Individualized Clinical Assessment' },
      { id: 'hospitality', label: 'Warm, Unhurried Hospitality' },
      { id: 'transparent', label: 'Transparent & Accessible Care' },
    ] satisfies FloatingCard[],
  },
  story: {
    label: 'ABOUT AISKIN',
    headingLine1: 'Beauty is personal.',
    headingAccent: 'Care should be too.',
    paragraphs: [
      'AISkin focuses on personalized, result-oriented aesthetic care, combining refined clinical experiences with warmth, transparency, and accessible pricing.',
      'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    ],
    quote: '“Beauty is personal. Care should be too.”',
    pillars: [
      'Individualized Clinical Assessment',
      'Warm, Unhurried Hospitality',
      'Transparent & Accessible Care',
    ],
    mainImage: '/about/story-waiting-area.jpg',
    mainImageAlt: 'AISkin clinic waiting area with AISkin logo wall',
    overlayImage: '/about/story-consultation.jpg',
    overlayImageAlt: 'AISkin private consultation room interior',
  },
  services: {
    label: 'OUR SERVICES',
    heading: 'Personalized Aesthetic Services',
    items: [
      { number: '01', title: 'Skin' },
      { number: '02', title: 'Hair' },
      { number: '03', title: 'Injectables' },
      { number: '04', title: 'Laser' },
      { number: '05', title: 'Wellness' },
    ] satisfies ServiceItem[],
  },
  approach: {
    label: 'OUR APPROACH',
    steps: [
      {
        number: '01',
        label: 'Stage One',
        title: 'Consultation',
        description: 'Individualized Clinical Assessment',
      },
      {
        number: '02',
        label: 'Stage Two',
        title: 'Treatment Plan',
        description: 'Transparent & Accessible Care',
      },
      {
        number: '03',
        label: 'Stage Three',
        title: 'Follow-up',
      },
    ] satisfies ApproachStep[],
  },
  doctor: {
    label: 'OUR DOCTOR',
    image: '/about/doctor.jpg',
    alt: 'AISkin doctor portrait',
    quote: '“Beauty is personal. Care should be too.”',
  },
  gallery: {
    label: 'INSIDE AISKIN',
    items: [
      {
        id: 'gallery-desk',
        image: '/about/gallery-desk.jpg',
        alt: 'AISkin front reception desk',
        caption: 'Reception Desk',
      },
      {
        id: 'gallery-signboard',
        image: '/about/gallery-signboard.jpg',
        alt: 'AISkin clinic signboard and branding',
        caption: 'Clinic Signboard',
      },
      {
        id: 'gallery-rooms',
        image: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment rooms corridor',
        caption: 'Treatment Rooms',
      },
      {
        id: 'gallery-lounge',
        image: '/about/gallery-lounge.jpg',
        alt: 'AISkin patient lounge area',
        caption: 'Patient Lounge',
      },
    ] satisfies GalleryItem[],
  },
  cta: {
    heading: 'Where Expertise Meets Compassion.',
    subtext:
      'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    buttonLabel: 'Book a Consultation',
    buttonTo: '/contact',
    backgroundImage: '/about/cta-exterior.jpg',
    backgroundAlt: 'AISkin Aesthetics & Anti-Aging clinic exterior',
  },
  footer: {
    summary:
      'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    copyright: '© AISkin Aesthetics & Anti-Aging',
  },
};
