export interface Course {
  tag: string;
  title: string;
  big: string;
  sub: string;
  desc: string;
  feats: string[];
}

export const courses: Course[] = [
  {
    tag: 'Engineering · IIT/NIT track',
    title: 'JEE (Main + Advanced)',
    big: 'JEE',
    sub: 'main + advanced',
    desc: 'A two-year build from fundamentals to Advanced-level problem solving, paced for real retention.',
    feats: [
      'Concept-first lectures on mechanics, EM, modern physics',
      'Advanced-level problem sets every week',
      'Full-length mock tests with detailed analysis',
      'One-on-one doubt clearing, 7 days a week',
    ],
  },
  {
    tag: 'Medical · MBBS track',
    title: 'NEET Physics',
    big: 'NEET',
    sub: 'medical entrance',
    desc: 'NEET physics demystified — high-yield concepts, speed, and accuracy under exam pressure.',
    feats: [
      'NCERT-aligned concept coverage',
      'Timed practice to beat the clock',
      'Previous-year question mastery',
      'Regular performance feedback to parents',
    ],
  },
  {
    tag: 'Scholarship · Class 10',
    title: 'NTSE Preparation',
    big: 'NTSE',
    sub: 'national talent',
    desc: "Sharpen reasoning and physics aptitude for one of India's most competitive scholarships.",
    feats: [
      'Aptitude + science fundamentals',
      'Logical reasoning drills',
      'Stage-wise mock exams',
      'Early head-start for JEE/NEET',
    ],
  },
  {
    tag: 'Competitions · Beyond syllabus',
    title: 'Physics Olympiad',
    big: 'OLY',
    sub: 'olympiad coaching',
    desc: 'For the student who loves physics for its own sake — deep, challenging, and rewarding.',
    feats: [
      'Olympiad-style problem solving',
      'Conceptual depth beyond boards',
      'Theory + experimental thinking',
      'Mentoring for genuine talent',
    ],
  },
  {
    tag: 'Class 9–10 · Early advantage',
    title: 'Foundation Course',
    big: 'FND',
    sub: 'class 9 & 10',
    desc: 'Build the habits and base that make Class 11–12 feel easy instead of overwhelming.',
    feats: [
      'Strong conceptual base in physics',
      'Smooth bridge to JEE/NEET prep',
      'Board + competitive readiness',
      'Confidence before the pressure starts',
    ],
  },
  {
    tag: 'Boards + competitive',
    title: 'Class 11 & 12 Physics',
    big: '11·12',
    sub: 'board + entrance',
    desc: 'School-aligned teaching that also gets you exam-ready — without juggling two systems.',
    feats: [
      'Complete CBSE/board coverage',
      'Parallel competitive prep',
      'Chapter-wise tests',
      'Small batches, individual attention',
    ],
  },
];

export interface Review {
  t: string;
  n: string;
  m: string;
}

export const reviews: Review[] = [
  {
    t: 'The teacher is highly experienced and passionate — small class sizes mean each student gets individual attention. They make learning physics an enjoyable experience.',
    n: 'Khurshid A.',
    m: 'Google review · ★★★★★',
  },
  {
    t: 'Rahul sir has taught my daughter for two years and she got selected in IIT this year. The personal connection he makes with each student is what makes him stand out. A humble and honest man.',
    n: 'Parent',
    m: 'Google review · ★★★★★',
  },
  {
    t: 'The best option for in-depth knowledge — small batches and regular exams keep a healthy competitive environment. Rahul sir made the complex topics of Class 12 physics so much easier. Highly recommended!',
    n: 'Vihaan R.',
    m: 'Google review · ★★★★★',
  },
];

export interface QuizItem {
  q: string;
  o: string[];
  a: number;
  why: string;
}

export const quiz: QuizItem[] = [
  {
    q: 'Drop a feather and a steel ball in a vacuum. Which hits the ground first?',
    o: ['The steel ball', 'The feather', 'They land together', 'Neither falls'],
    a: 2,
    why: 'No air resistance → same acceleration g. Galileo was right.',
  },
  {
    q: "You're in a lift that suddenly free-falls. Your apparent weight is…",
    o: ['Doubled', 'Unchanged', 'Zero', 'Halved'],
    a: 2,
    why: 'In free fall everything accelerates at g together — you feel weightless.',
  },
  {
    q: 'Throw a ball straight up. At the very top, its acceleration is…',
    o: ['Zero', 'g, downward', 'g, upward', 'Infinite'],
    a: 1,
    why: 'Velocity is zero at the top, but gravity never switches off — a = g downward.',
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/iit-starts-here.jpg', alt: 'School of Physics flyer — "Your Dream IIT Starts Here"' },
  { src: '/images/brighter-futures.jpg', alt: 'School of Physics flyer — "Building Brighter Futures, One Concept at a Time"' },
  { src: '/images/concept-timbre.jpg', alt: 'Physics concept card — Timbre, the characteristic quality of sound' },
  { src: '/images/potential-performance.jpg', alt: 'School of Physics flyer — "Turn Your Potential Into Performance"' },
  { src: '/images/concept-kundts-tube.jpg', alt: "Physics concept card — Kundt's Tube" },
  { src: '/images/master-physics.jpg', alt: 'School of Physics flyer — "Master Physics, Build Confidence, Crack JEE"' },
  { src: '/images/concept-self-induction.jpg', alt: 'Physics concept card — Coefficient of Self-Induction' },
  { src: '/images/concept-orbit.jpg', alt: 'Physics concept card — Synchronous / geosynchronous orbit' },
  { src: '/images/master-chemistry.jpg', alt: 'School of Chemistry flyer — "Master Chemistry, Understand. Practice. Succeed."' },
  { src: '/images/concept-remote-sensing.jpg', alt: 'Physics concept card — Remote Sensing' },
  { src: '/images/concept-triple-point.jpg', alt: 'Physics concept card — Triple Point of water' },
  { src: '/images/concept-electrical-power.jpg', alt: 'Physics concept card — Electrical Power' },
];

export const site = {
  phoneDisplay: '+91 95608 44627',
  tel: 'tel:+919560844627',
  wa: 'https://wa.me/919560844627',
  waFloat:
    "https://wa.me/919560844627?text=Hi%20School%20of%20Physics%2C%20I'd%20like%20to%20book%20a%20free%20demo%20class.",
  addressLine1: 'I-69, South City II, Sector 49,',
  addressLine2: 'Gurugram, Haryana 122018',
  mapsLink: 'https://maps.app.goo.gl/enfpFd7Gt9iJKSQ97',
  mapEmbed: 'https://maps.google.com/maps?q=28.418871,77.0575479&z=17&output=embed',
  facebook: 'https://www.facebook.com/schoolofphysics99/',
  instagram: 'https://www.instagram.com/schoolofphysics/',
  youtube: 'https://www.youtube.com/@schoolofphysics-RahulMishra',
};
