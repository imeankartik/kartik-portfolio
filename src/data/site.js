/**
 * Single source of truth for all copy and links.
 * Everything marked PLACEHOLDER should be replaced with real content.
 */
export const site = {
  name: 'SICK MOTIONS',
  role: 'Your ideas in right hands',

  // PLACEHOLDER: use your real address
  email: 'hisharmakartik@gmail.com',

  // PLACEHOLDER: drives the live clock in the header and footer
  location: { label: 'India', timeZone: 'Asia/Kolkata' },

  available: true,

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  // PLACEHOLDER hrefs: add your real profile URLs
  socials: [
    { label: 'Instagram', cta: 'Follow', href: 'https://www.instagram.com/sickmotionsx/reels/?hl=en' },
    { label: 'LinkedIn', cta: 'Connect', href: 'https://www.linkedin.com/in/hikartiksharma/' },
  ],
};

export const hero = {
  lead: 'Your next launch deserves a bigger audience. ',
  phrases: [
    'Get more early signups.',
    'Build pre-launch demand.',
    'Turn interest into signups.',
    'demos users actually watch.',
    'teams ready for launch day.',
  ],
  intro:
    "I help SaaS, AI, and tech companies turn complex products into compelling videos that build excitement, explain value, and drive early signups. From concept to final frame, I handle the entire creative process",
  video: { src: '/videos/header.mp4', poster: null },
};

// PLACEHOLDER logos: swap `name` for an <img> once you have real files
export const brands = [
  { name: 'Brand One', shape: 'circle' },
  { name: 'Brand Two', shape: 'square' },
  { name: 'Brand Three', shape: 'triangle' },
  { name: 'Brand Four', shape: 'diamond' },
  { name: 'Brand Five', shape: 'ring' },
  { name: 'Brand Six', shape: 'half' },
  { name: 'Brand Seven', shape: 'square' },
  { name: 'Brand Eight', shape: 'circle' },
];

/**
 * Selected work: keep this to 3-4 projects.
 * size: 'lg' | 'sm' controls the asymmetric grid. Projects fill rows of two in
 * order, so order them large+small, then small+large (as the reference does).
 * PLACEHOLDER content: no real client work is implied.
 */
export const projects = [
  {
    id: 'saas-explainer',
    size: 'lg',
    title: 'Astra motion project',
    client: 'Client name',
    category: 'Explainer',
    roles: ['Motion design', 'Sound design'],
    description: 'A thirty-second film that turns a complex product into one clear idea.',
    year: '2026',
    src: '/videos/project-01.mp4',
    poster: null,
    tone: 'lilac',
  },
  {
    id: 'launch-film',
    size: 'sm',
    title: 'Linkedin motion project',
    client: 'Client name',
    category: 'Launch',
    roles: ['Storyboard', 'Motion design'],
    description: 'An announcement film cut for the site, social and the launch day feed.',
    year: '2026',
    src: '/videos/project-02.mp4',
    poster: null,
    tone: 'night',
  },
  {
    id: 'app-animation',
    size: 'sm',
    title: 'Cold iq motion project',
    client: 'Client name',
    category: 'Animation',
    roles: ['UI animation', 'Sound design'],
    description: 'A feature walkthrough that shows the product in motion, on brand.',
    year: '2026',
    src: '/videos/project-03.mp4',
    poster: null,
    tone: 'forest',
  },
  {
    id: 'founder-story',
    size: 'lg',
    title: 'Click Up motion project',
    client: 'Client name',
    category: '',
    roles: [''],
    description: '',
    year: '2026',
    src: '/videos/project-04.mp4',
    poster: null,
    tone: 'sky',
  },
];

export const about = {
  paragraphs: [
    "Your product deserves more than just a good-looking video. It needs a story that makes people understand its value, stay engaged, and take action.",
   "I'm Kartik, founder of Sickmotions helping SaaS founders and tech teams turn complex products into clear, engaging films that make products easier to understand and harder to ignore.",

    "From strategy and storyboarding to animation and final delivery, I focus on one thing: making every second count. The result is a film that communicates your value, builds trust, and gives people a reason to take the next step."
  ],
  meta: [
    { label: 'Based in', value: 'India, working worldwide' }, // PLACEHOLDER
    { label: 'Working with', value: 'SaaS companies, founders and agencies' },
  ],
};

export const services = [
  {
    title: 'SaaS Explainer Videos',
    text: 'Clear, concise films that show what your product does and why it matters.',
  },
  {
    title: 'Product Animations',
    text: 'Feature walkthroughs and UI animation that put your product in motion.',
  },
  {
    title: 'Product Launch Videos',
    text: 'Announcement films and teasers built for launch day, cut for every channel.',
  },
  {
    title: 'Motion Graphics',
    text: 'Motion systems, social cuts and full edits that keep your content sharp.',
  },
];

// PLACEHOLDER testimonials
export const testimonials = [
  {
    quote:
      '"He understood exactly what we wanted and translated our vision into a polished video. Great attention to detail and an even better final result"',
    name: 'Jason Patel',
    role: 'FOUNDER, VIEWINGS.NZ',
  },
  {
    quote:
      '"Great communication throughout the process, a clear creative direction, and a level of execution that made the entire collaboration easy"',
    name: 'James Shadrach',
    role: 'FOUNDER, PURPOSE PRODUCTION',
  },
  {
    quote:
      '"He brought our ideas to life with thoughtful motion design and an impressive eye for detail. The final delivery exceeded expectations.".',
    name: 'Eddy Bahnam',
    role: 'FOUNDER, THRII',
  },
];

export const contact = {
  headline: 'Get in touch',
  formLead: 'Prefer a brief?',
  formCta: 'Book a 30-minute call',
};
