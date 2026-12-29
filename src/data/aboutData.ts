export interface ServiceBlock {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface WhyItem {
  number: string;
  title: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role?: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  category?: string;
}

export const isPlaceholderText = (value: string): boolean =>
  value.includes('[') && value.includes(']');

export const showIfRealOrDev = (hasPlaceholder: boolean): boolean =>
  !hasPlaceholder || import.meta.env.DEV;

export const contactDetails = {
  brandName: 'AISkin',
  tagline: 'Aesthetics & Anti-Aging',
  phonePrimary: '+91 99404 42496',
  phonePrimaryHref: 'tel:+919940442496',
  phoneSecondary: '+91 95662 25444',
  phoneSecondaryHref: 'tel:+919566225444',
  email: 'aiskinclinic24@gmail.com',
  emailHref: 'mailto:aiskinclinic24@gmail.com',
  instagram: 'https://instagram.com/aiskinclinic',
  instagramHandle: '@aiskinclinic',
  address:
    'CMR Tower, New No. 160, Gollavar Agraharam Road, Old Washermanpet, Chennai 600021',
  hours: 'Open daily, 10 AM to 9 PM',
};

export const aboutData = {
  hero: {
    eyebrow: '7 Years of Clinical Aesthetic Experience',
    headline: 'Where Expertise Meets',
    headlineAccent: 'Compassion.',
    subtitle:
      'AISkin focuses on personalized, result-oriented aesthetic care, combining refined clinical experiences with warmth, transparency, and accessible pricing.',
    ctaLabel: 'Book Consultation',
    ctaHref: '#consultation',
    image: '/about/hero-reception.jpg',
    imageAlt: 'AISkin Aesthetics & Anti-Aging clinic reception in Old Washermanpet, Chennai',
  },
  intro: {
    eyebrow: 'Who We Are',
    heading: 'Beauty is personal.',
    headingAccent: 'Care should be too.',
    body: 'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    collage: [
      {
        src: '/about/story-waiting-area.jpg',
        alt: 'AISkin clinic waiting area with logo wall',
      },
      {
        src: '/about/story-consultation.jpg',
        alt: 'AISkin private consultation room',
      },
      {
        src: '/about/gallery-desk.jpg',
        alt: 'AISkin reception desk details',
      },
    ],
  },
  doctor: {
    eyebrow: 'Meet the Doctor',
    image: '/about/doctor.jpg',
    imageAlt: 'AISkin doctor portrait',
    name: '[DOCTOR NAME]',
    qualifications: '[QUALIFICATIONS]',
    bio: '[DOCTOR BIO]',
  },
  story: {
    eyebrow: 'Our Story',
    heading: 'AISkin Aesthetics & Anti-Aging',
    paragraphs: [
      'AISkin is a skin and aesthetics clinic in Old Washermanpet, Chennai, with 7 years of clinical aesthetic experience. We offer personalized, result-oriented care in a warm and welcoming space.',
      'Every plan starts with a consultation, moves to a treatment plan made for you, and continues with follow-up. Our focus is result-oriented treatment with safety and trust for every patient.',
    ],
    photos: [
      {
        src: '/about/gallery-lounge.jpg',
        alt: 'AISkin patient lounge area',
      },
      {
        src: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment rooms',
      },
      {
        src: '/about/entrance-sign.jpg',
        alt: 'AISkin clinic entrance sign',
      },
    ],
  },
  services: {
    eyebrow: 'Our Services',
    heading: 'Personalized Aesthetic Care',
    items: [
      {
        id: 'skin',
        number: '01',
        title: 'Skin',
        description: '[SKIN SERVICE DESCRIPTION]',
        image: '/about/gallery-desk.jpg',
        alt: 'AISkin skin care and reception space',
      },
      {
        id: 'hair',
        number: '02',
        title: 'Hair',
        description: '[HAIR SERVICE DESCRIPTION]',
        image: '/about/story-consultation.jpg',
        alt: 'AISkin consultation room for hair assessments',
      },
      {
        id: 'injectables',
        number: '03',
        title: 'Injectables',
        description: '[INJECTABLES SERVICE DESCRIPTION]',
        image: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment room for injectable care',
      },
      {
        id: 'laser',
        number: '04',
        title: 'Laser',
        description: '[LASER SERVICE DESCRIPTION]',
        image: '/about/gallery-signboard.jpg',
        alt: 'AISkin clinic branding and laser care suite',
      },
    ] satisfies ServiceBlock[],
  },
  why: {
    eyebrow: 'Why AISkin',
    heading: 'Care Built Around You',
    items: [
      { number: '01', title: 'Individualized Clinical Assessment' },
      { number: '02', title: 'Warm Unhurried Hospitality' },
      { number: '03', title: 'Transparent & Accessible Care' },
      { number: '04', title: 'Result-oriented Treatments' },
      { number: '05', title: 'Affordable Premium Care' },
      { number: '06', title: 'Safe & Trustworthy' },
    ] satisfies WhyItem[],
  },
  testimonials: {
    eyebrow: 'Patient Testimonials',
    heading: 'Stories From Our Patients',
    items: [
      {
        id: 't1',
        quote: '[TESTIMONIAL QUOTE 1]',
        author: '[PATIENT NAME 1]',
      },
      {
        id: 't2',
        quote: '[TESTIMONIAL QUOTE 2]',
        author: '[PATIENT NAME 2]',
      },
    ] as TestimonialItem[],
  },
  blog: {
    eyebrow: 'Blog & Skin Care Tips',
    heading: 'Insights From AISkin',
    items: [
      {
        id: 'b1',
        title: '[ARTICLE TITLE 1]',
        excerpt: '[ARTICLE EXCERPT 1]',
        image: '/about/story-waiting-area.jpg',
        alt: 'AISkin skin care article placeholder image',
        category: 'Skin Care',
      },
      {
        id: 'b2',
        title: '[ARTICLE TITLE 2]',
        excerpt: '[ARTICLE EXCERPT 2]',
        image: '/about/gallery-lounge.jpg',
        alt: 'AISkin aesthetics article placeholder image',
        category: 'Aesthetics',
      },
      {
        id: 'b3',
        title: '[ARTICLE TITLE 3]',
        excerpt: '[ARTICLE EXCERPT 3]',
        image: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment care article placeholder image',
        category: 'Wellness',
      },
    ] satisfies BlogPostItem[],
  },
  cta: {
    eyebrow: 'Book a Consultation',
    heading: 'Begin Your Personalized Care Journey',
    subtitle:
      'Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.',
    buttonLabel: 'Book Consultation',
    backgroundImage: '/about/cta-exterior.jpg',
    backgroundAlt: 'AISkin Aesthetics & Anti-Aging clinic exterior in Chennai',
  },
  marquee: {
    items: [
      'AISkin Aesthetics & Anti-Aging',
      'Personalized Care',
      '7 Years of Clinical Aesthetic Experience',
      'Old Washermanpet, Chennai',
    ],
  },
  featureCards: {
    eyebrow: 'Our Promise',
    backgroundImage: '/about/cta-exterior.jpg',
    backgroundAlt: 'AISkin clinic exterior',
    items: [
      {
        id: 'fc1',
        title: 'Personalized Care',
        body: 'Every plan begins with an individual clinical assessment.',
      },
      {
        id: 'fc2',
        title: 'Warm Hospitality',
        body: 'Unhurried care in a warm and welcoming space.',
      },
      {
        id: 'fc3',
        title: 'Transparent Pricing',
        body: 'Accessible care with clear, upfront pricing.',
      },
    ],
  },
  philosophy: {
    eyebrow: 'Our Philosophy',
    statement: '[PHILOSOPHY STATEMENT]',
  },
  concerns: {
    eyebrow: 'Common Concerns',
    heading: 'We understand where you are',
    body: '[COMMON CONCERNS DESCRIPTION]',
    image: '/about/gallery-desk.jpg',
    imageAlt: 'AISkin clinic reception desk',
  },
  journey: {
    eyebrow: 'Our Journey',
    heading: 'How We Care',
    body: '[OUR JOURNEY TEXT]',
    accentLine: '[ACCENT QUOTE]',
    photos: [
      { src: '/about/story-waiting-area.jpg', alt: 'AISkin waiting area' },
      { src: '/about/story-consultation.jpg', alt: 'AISkin consultation room' },
      { src: '/about/gallery-lounge.jpg', alt: 'AISkin patient lounge' },
    ],
  },
  consultWays: {
    eyebrow: 'Ways to Consult',
    heading: 'Start Your Visit',
    backgroundImage: '/about/hero-reception.jpg',
    backgroundAlt: 'AISkin clinic reception area',
    items: [
      { id: 'cw1', title: '[CONSULT OPTION 1]', detail: '[CONSULT OPTION 1 DETAIL]' },
      { id: 'cw2', title: '[CONSULT OPTION 2]', detail: '[CONSULT OPTION 2 DETAIL]' },
    ],
  },
  socialBar: {
    label: 'Connect With AISkin',
  },
  highlights: {
    heading: 'Care at AISkin',
    subtitle: 'Personalized skin and aesthetic care in Old Washermanpet, Chennai.',
    stats: [
      { value: '7+', caption: 'Years of clinical aesthetic experience' },
      { value: '5', caption: 'Service areas: Skin, Hair, Injectables, Laser, Wellness' },
      { value: '3', caption: 'Stages: Consultation, Treatment Plan, Follow-up' },
    ],
    cards: {
      left: {
        image: '/about/gallery-desk.jpg',
        alt: 'AISkin front reception desk',
        title: 'Individualized Clinical Assessment',
      },
      rightTop: {
        image: '/about/story-consultation.jpg',
        alt: 'AISkin consultation room',
        title: 'Treatment plans made for you',
      },
      rightBottom: {
        image: '/about/gallery-lounge.jpg',
        alt: 'AISkin patient lounge',
        title: 'Warm, unhurried hospitality',
        ctaLabel: 'Book a consultation',
        ctaHref: '#contact',
      },
    },
  },
  invite: {
    slides: [
      {
        id: 's1',
        quote: 'Let’s care for your skin together.',
        sub: 'Start with a consultation at AISkin.',
      },
      {
        id: 's2',
        quote: 'Beauty is personal. Care should be too.',
        sub: 'Every plan begins with an individual assessment.',
      },
      {
        id: 's3',
        quote: 'Care that feels unhurried.',
        sub: 'A warm and welcoming space in Old Washermanpet.',
      },
    ],
    cards: {
      left: {
        title: 'New here?',
        body: 'Book a consultation and get a treatment plan made for you.',
        ctaLabel: 'Book a consultation',
        ctaHref: '#contact',
      },
      right: {
        title: 'Have a question?',
        body: 'Call the clinic and talk to us before you visit.',
        ctaLabel: 'Call now',
        ctaHref: contactDetails.phonePrimaryHref,
      },
    },
  },
  trust: {
    label: 'Trusted care',
    statementBefore: 'Skin and aesthetic care that begins with listening,',
    statementAfter: 'continues with a clear plan, and follows up with you.',
    caption: 'See inside our clinic',
    photos: [
      { src: '/about/gallery-desk.jpg', alt: 'AISkin front reception desk' },
      { src: '/about/gallery-lounge.jpg', alt: 'AISkin patient lounge' },
      { src: '/about/gallery-signboard.jpg', alt: 'AISkin clinic signboard' },
    ],
    stats: [
      { value: '7+', caption: 'Years of clinical aesthetic experience', dots: 1 },
      { value: '5', caption: 'Service areas', dots: 2 },
      { value: '3', caption: 'Care stages', dots: 3 },
    ],
  },
  serviceAccordion: {
    label: 'Services',
    headingMain: 'Care for your',
    headingAccent: 'skin and hair',
    ctaLabel: 'Book a consultation',
    ctaHref: '#contact',
    items: [
      {
        id: 'skin',
        title: 'Skin',
        description: 'Skin care planned around an individual assessment.',
      },
      {
        id: 'hair',
        title: 'Hair',
        description: 'Hair and scalp concerns, starting with a consultation.',
      },
      {
        id: 'injectables',
        title: 'Injectables',
        description: 'Discussed with you before any treatment.',
      },
      {
        id: 'laser',
        title: 'Laser',
        description: 'Suitability is checked at your consultation.',
      },
      {
        id: 'wellness',
        title: 'Wellness',
        description: 'Ask us what is right for you.',
      },
    ],
  },
  process: {
    label: 'Stages',
    heading: 'A clear and simple process',
    steps: [
      {
        num: 1,
        label: '01',
        title: 'Consultation',
        description: 'Individualized clinical assessment.',
      },
      {
        num: 2,
        label: '02',
        title: 'Treatment Plan',
        description: 'Transparent and accessible care.',
      },
      {
        num: 3,
        label: '03',
        title: 'Follow-up',
        description: 'We check on your progress with you.',
      },
    ],
    photos: {
      first: {
        src: '/about/story-consultation.jpg',
        alt: 'AISkin consultation room',
      },
      second: {
        src: '/about/gallery-lounge.jpg',
        alt: 'AISkin patient lounge',
      },
    },
  },
  serviceCards: {
    heading: 'Our services',
    subtitle: 'Skin and aesthetic care, planned around you.',
    ctaLabel: 'Book a consultation',
    ctaHref: '#contact',
    linkLabel: 'Ask about this',
    items: [
      {
        id: 'skin',
        title: 'Skin',
        description: 'Care planned around an individual assessment.',
        icon: 'droplet',
      },
      {
        id: 'hair',
        title: 'Hair',
        description: 'Hair and scalp concerns, starting with a consultation.',
        icon: 'waves',
      },
      {
        id: 'injectables',
        title: 'Injectables',
        description: 'Discussed with you before any treatment.',
        icon: 'syringe',
      },
      {
        id: 'laser',
        title: 'Laser',
        description: 'Suitability is checked at your consultation.',
        icon: 'zap',
      },
      {
        id: 'wellness',
        title: 'Wellness',
        description: 'Ask us what is right for you.',
        icon: 'leaf',
      },
    ],
  },
};
