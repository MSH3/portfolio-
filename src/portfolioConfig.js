// ╔══════════════════════════════════════════════════════════════════╗
// ║           📁 PORTFOLIO CONFIG — ملف إعدادات الموقع              ║
// ║  ✏️  كل التعديلات تتم هنا فقط                                    ║
// ╚══════════════════════════════════════════════════════════════════╝
//
// 📂 ضع الصور في هذا المسار بالضبط:
//
//  my-portfolio/
//  ├── public/
//  │   ├── cv.pdf                     ← ملف CV
//  │   └── images/
//  │       ├── hero-photo.jpg         ← صورة Hero
//  │       ├── about-photo.jpg        ← صورة About
//  │       └── projects/
//  │           ├── project-1.jpg
//  │           ├── project-2.jpg
//  │           └── ...
//  └── src/
//      ├── portfolioConfig.js         ← هذا الملف
//      └── Portfolio.jsx

// ─────────────────────────────────────────
// 🎨 الألوان
// ─────────────────────────────────────────
export const COLORS = {
  primary:      '#FD6F00',
  gradientLogo: 'linear-gradient(90deg, #FA6E00 0%, #E60026 100%)',
  gradientMain: 'linear-gradient(94deg, #FD6F00 3%, #E46400 95%)',
  gradientHero: 'linear-gradient(90deg, #984300 0%, #FD6F00 42%, #CA5900 90%)',
  background:   'radial-gradient(ellipse at top, #1a0a05 0%, #0a0a0a 50%, #000000 100%)',
};

// ─────────────────────────────────────────
// 🧑 المعلومات الشخصية + الصور
// ─────────────────────────────────────────
export const PERSONAL = {
  logoText: 'MF.',
  greeting: 'Hi I am',
  name:     'Mahmood Fazile',
  title:    'UI/UX designer',
  rating:   '5.0 Rated',

  // 📸 صورة Hero — اتركها '' لاستخدام الإيموجي
  // مثال: '/images/hero-photo.jpg'  أو  'https://...'
  heroPhoto: '',
  heroEmoji: '🧑‍💻',

  // 📸 صورة About — اتركها '' لاستخدام الإيموجي
  aboutPhoto: '',
  aboutEmoji: '👨‍🎨',

  // 📄 ملف CV — ضعه في public/cv.pdf
  cvFile: '/cv.pdf',

  bio: `I'm a UI/UX designer crafting digital experiences that people actually love.
For over five years, I've partnered with founders, startups, and growing teams
to turn rough ideas into products that feel effortless.

My approach blends research, strategy, and pixel-precision. Every interaction
I design is intentional — from the first tap to the smallest animation.`,
};

// ─────────────────────────────────────────
// 📊 الإحصائيات
// ─────────────────────────────────────────
export const STATS = [
  { value: '5+',  label: 'Experiences'   },
  { value: '20+', label: 'Projects done' },
  { value: '80+', label: 'Happy Clients' },
];

// ─────────────────────────────────────────
// 🔗 التواصل الاجتماعي
// ─────────────────────────────────────────
export const SOCIAL = {
  instagram: 'https://instagram.com/mahmood.fazile',
  linkedin:  'https://linkedin.com/in/mahmood-fazile',
  dribbble:  'https://dribbble.com/mahmoodfazile',
  github:    'https://github.com/mahmoodfazile',
};

// ─────────────────────────────────────────
// 📞 التواصل
// ─────────────────────────────────────────
export const CONTACT = {
  email: 'Mahmood.fazile7005@gmail.com',
  phone: '+93 729 107 005',
  serviceOptions: [
    { value: 'app',      label: 'App Design'   },
    { value: 'web',      label: 'Web Design'    },
    { value: 'branding', label: 'Branding'      },
    { value: 'video',    label: 'Video Editing' },
    { value: 'ux',       label: 'UX Research'   },
  ],
};

// ─────────────────────────────────────────
// ⚙️ الخدمات
// ─────────────────────────────────────────
export const SERVICES = [
  {
    icon: 'Smartphone', title: 'App Design',
    description: 'Crafting intuitive mobile experiences with pixel-perfect attention to detail.',
    gradient: 'linear-gradient(135deg, #FD6F00, #E46400)',
  },
  {
    icon: 'Monitor', title: 'Web Design',
    description: 'Building beautiful, responsive websites that convert visitors into loyal customers.',
    gradient: 'linear-gradient(135deg, #E60026, #984300)',
  },
  {
    icon: 'Palette', title: 'Branding',
    description: 'Creating distinctive brand identities that tell your story and resonate with your audience.',
    gradient: 'linear-gradient(135deg, #FA6E00, #E60026)',
  },
  {
    icon: 'Layers', title: 'UX Research',
    description: 'Deep user insights and data-driven strategies to inform every design decision.',
    gradient: 'linear-gradient(135deg, #CA5900, #FD6F00)',
  },
  {
    icon: 'Video', title: 'Video Editing',
    description: 'Engaging motion graphics and video content that captivate audiences.',
    gradient: 'linear-gradient(135deg, #984300, #E60026)',
  },
  {
    icon: 'PenTool', title: 'Illustration',
    description: 'Custom illustrations and graphics that add personality to your products.',
    gradient: 'linear-gradient(135deg, #E46400, #FA6E00)',
  },
];

// ─────────────────────────────────────────
// 🛠️ المهارات
// ─────────────────────────────────────────
export const SKILLS = [
  { icon: 'Figma',     name: 'Figma',       percentage: 100 },
  { icon: 'PenTool',   name: 'Adobe XD',    percentage: 95  },
  { icon: 'ImageIcon', name: 'Photoshop',   percentage: 85  },
  { icon: 'Palette',   name: 'Illustrator', percentage: 75  },
  { icon: 'Video',     name: 'Premiere',    percentage: 70  },
];

// ─────────────────────────────────────────
// 🗂️ المشاريع
// ─────────────────────────────────────────
// image: '/images/projects/name.jpg'  أو  'https://...'  أو  '' للإيموجي
export const PROJECTS = [
  {
    title: 'Fintech App',   category: 'App mobile design',
    image: '',  emoji: '💳', link: '#',
    gradient: 'linear-gradient(135deg, #FD6F00, #E60026)',
  },
  {
    title: 'Studio Site',   category: 'Website design',
    image: '',  emoji: '🎨', link: '#',
    gradient: 'linear-gradient(135deg, #E60026, #984300)',
  },
  {
    title: 'Health App',    category: 'App mobile design',
    image: '',  emoji: '🏥', link: '#',
    gradient: 'linear-gradient(135deg, #FA6E00, #CA5900)',
  },
  {
    title: 'Dashboard',     category: 'App desktop',
    image: '',  emoji: '📊', link: '#',
    gradient: 'linear-gradient(135deg, #984300, #FD6F00)',
  },
  {
    title: 'Cafe Brand',    category: 'Branding',
    image: '',  emoji: '☕', link: '#',
    gradient: 'linear-gradient(135deg, #CA5900, #E60026)',
  },
  {
    title: 'Travel App',    category: 'App mobile design',
    image: '',  emoji: '✈️', link: '#',
    gradient: 'linear-gradient(135deg, #E46400, #FA6E00)',
  },
];

// ─────────────────────────────────────────
// 🔘 فلاتر Portfolio
// ─────────────────────────────────────────
export const PORTFOLIO_FILTERS = [
  'All', 'Website design', 'App mobile design', 'App desktop', 'Branding',
];

// ─────────────────────────────────────────
// 🧭 شريط التنقل
// ─────────────────────────────────────────
export const NAV_ITEMS = [
  { id: 'home',      label: 'Home'       },
  { id: 'services',  label: 'Services'   },
  { id: 'about',     label: 'About me'   },
  { id: 'portfolio', label: 'Portfolio'  },
  { id: 'contact',   label: 'Contact me' },
];

// ─────────────────────────────────────────
// 📝 النصوص
// ─────────────────────────────────────────
export const LABELS = {
  hireMe: 'Hire Me',   downloadCV: 'Download CV',
  servicesTitle: 'Services',
  servicesSubtitle: 'From concept to launch, I deliver end-to-end design solutions.',
  aboutTitle: 'About Me',
  aboutSubtitle: 'UI/UX design, with a passion for motion and storytelling through pixels.',
  portfolioTitle: 'Portfolio',
  contactTitle: 'Contact me',
  contactSubtitle: "Got a project in mind? Let's turn your idea into something people love.",
  formName: 'Name', formEmail: 'Email', formPhone: 'Phone Number',
  formService: 'Service of Interest', formTimeline: 'Timeline', formDetails: 'Project Details...',
  skillsTitle: 'My Toolkit',
  sendLabel: 'Send',
  footerCredit: 'Designed by @mahmood.fazile — UI/UX designer',
};

// ─────────────────────────────────────────
// 🔢 ترتيب الأقسام
// ─────────────────────────────────────────
export const SECTION_ORDER = [
  'hero', 'services', 'about', 'portfolio', 'contact',
];
