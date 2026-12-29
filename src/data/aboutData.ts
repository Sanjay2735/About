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
    name: 'Dr. Ananya Krishnan',
    qualifications: 'MBBS, MD (Dermatology) — Aesthetic Physician',
    bio: 'With over 7 years of clinical experience in aesthetic dermatology and skin wellness, our lead physician focuses on natural-looking, personalized treatments designed around your comfort, safety, and long-term skin health.',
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
        description:
          'Clinical skin assessments and customized facials targeting pigmentation, acne, dullness, and uneven texture.',
        image: '/about/gallery-desk.jpg',
        alt: 'AISkin skin care and reception space',
      },
      {
        id: 'hair',
        number: '02',
        title: 'Hair',
        description:
          'Targeted scalp evaluations and restorative hair wellness plans designed around your hair health goals.',
        image: '/about/story-consultation.jpg',
        alt: 'AISkin consultation room for hair assessments',
      },
      {
        id: 'injectables',
        number: '03',
        title: 'Injectables',
        description:
          'Subtle, balanced aesthetic enhancements discussed thoroughly with you before any treatment begins.',
        image: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment room for injectable care',
      },
      {
        id: 'laser',
        number: '04',
        title: 'Laser',
        description:
          'Modern laser treatments where skin suitability, safety, and comfort are carefully checked during consultation.',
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
        quote:
          'The consultation felt calm and unhurried. Everything was explained clearly before my treatment, and the clinic feels genuinely welcoming.',
        author: 'Priya S.',
        role: 'Chennai',
      },
      {
        id: 't2',
        quote:
          'Very transparent pricing and thoughtful follow-up care. I appreciated how personalized the whole experience was from start to finish.',
        author: 'Karthik R.',
        role: 'Old Washermanpet',
      },
      {
        id: 't3',
        quote:
          'I felt heard from the very first visit. The doctor took time to understand my skin routine and recommended only what I truly needed.',
        author: 'Divya M.',
        role: 'Royapuram',
      },
      {
        id: 't4',
        quote:
          'Clean, peaceful interiors and a warm team that makes every appointment comfortable. Truly a trustworthy clinic in North Chennai.',
        author: 'Arjun K.',
        role: 'Washermanpet',
      },
    ] as TestimonialItem[],
  },
  blog: {
    eyebrow: 'Blog & Skin Care Tips',
    heading: 'Insights From AISkin',
    items: [
      {
        id: 'b1',
        title: 'Building a Gentle Daily Skin Routine',
        excerpt:
          'Simple steps for cleansing, hydration, and sun protection tailored to warm Chennai weather.',
        image: '/about/story-waiting-area.jpg',
        alt: 'AISkin skin care article',
        category: 'Skin Care',
      },
      {
        id: 'b2',
        title: 'What to Expect at Your First Consultation',
        excerpt:
          'A quick guide to how our unhurried clinical assessment helps shape your personalized care plan.',
        image: '/about/gallery-lounge.jpg',
        alt: 'AISkin aesthetics article',
        category: 'Aesthetics',
      },
      {
        id: 'b3',
        title: 'Preparing Your Skin Before Laser Care',
        excerpt:
          'Practical tips to keep your skin calm, comfortable, and ready ahead of your appointment.',
        image: '/about/gallery-rooms.jpg',
        alt: 'AISkin treatment care article',
        category: 'Wellness',
      },
      {
        id: 'b4',
        title: 'Understanding Pigmentation & Uneven Tone',
        excerpt:
          'Why sun exposure, lifestyle, and barrier health matter when planning personalized skin treatments.',
        image: '/about/gallery-desk.jpg',
        alt: 'AISkin pigmentation care article',
        category: 'Skin Care',
      },
      {
        id: 'b5',
        title: 'Simple Habits for Healthier Hair & Scalp',
        excerpt:
          'Everyday scalp care fundamentals and when to consider an in-clinic evaluation.',
        image: '/about/story-consultation.jpg',
        alt: 'AISkin hair wellness article',
        category: 'Hair Care',
      },
      {
        id: 'b6',
        title: 'Post-Treatment Aftercare Made Simple',
        excerpt:
          'Gentle ways to protect your skin barrier and maintain results after an aesthetic session.',
        image: '/about/hero-reception.jpg',
        alt: 'AISkin aftercare article',
        category: 'Aftercare',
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
    statement:
      'Refined clinical care works best when it is personal, transparent, and delivered with warmth.',
  },
  concerns: {
    eyebrow: 'Common Concerns',
    heading: 'We understand where you are',
    body: 'Whether you are noticing uneven tone, breakouts, hair thinning, or simply want a healthier routine, we listen first and build a clear plan around your comfort.',
    image: '/about/gallery-desk.jpg',
    imageAlt: 'AISkin clinic reception desk',
  },
  journey: {
    eyebrow: 'Our Journey',
    heading: 'How We Care',
    body: 'Over 7 years in Old Washermanpet, Chennai, we have focused on unhurried consultations, clear guidance, and safe, trustworthy aesthetic experiences.',
    accentLine: 'Beauty is personal. Care should be too.',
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
      {
        id: 'cw1',
        title: 'In-Clinic Consultation',
        detail: 'Visit us daily between 10 AM and 9 PM at Old Washermanpet, Chennai for an individual clinical assessment.',
      },
      {
        id: 'cw2',
        title: 'Call Ahead Before Visiting',
        detail: 'Reach our team directly on +91 99404 42496 or +91 95662 25444 for appointment queries and timings.',
      },
      {
        id: 'cw3',
        title: 'Email Your Questions',
        detail: 'Write to aiskinclinic24@gmail.com to ask about skin, hair, laser, or injectable consultations.',
      },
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
