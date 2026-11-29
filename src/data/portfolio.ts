export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  badgeColor: 'bg-primary' | 'bg-secondary' | 'bg-mint' | 'bg-tertiary';
  iconName: 'Globe' | 'Smartphone' | 'Server' | 'Database' | 'Terminal';
  items: string[];
  spanTwo?: boolean;
}

export interface ErpModule {
  id: string;
  tabLabel: string;
  accentBg: string;
  cards: {
    tag: string;
    title: string;
    description: string;
  }[];
}

export interface CaseStudyModalData {
  eyebrow: string;
  title: string;
  liveUrl?: string;
  liveLabel?: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: 'Compass' | 'Store' | 'Receipt' | 'Layers';
  accentColor: 'primary' | 'secondary' | 'mint' | 'tertiary';
}

export interface LeadershipEvent {
  id: string;
  badge: string;
  badgeColor: 'bg-secondary' | 'bg-tertiary' | 'bg-mint';
  title: string;
  description: string;
  image: string;
  fallbackImage?: string;
  alt: string;
}

export interface JourneyItem {
  category: string;
  badgeColor: 'bg-primary' | 'bg-mint' | 'bg-secondary' | 'bg-tertiary';
  period: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  badgeColor: 'bg-primary' | 'bg-secondary' | 'bg-mint' | 'bg-tertiary';
}

export const PROFILE = {
  initials: 'NS',
  name: 'Nidthish Selvam',
  roleLine: 'Freelance Full-Stack · Flutter · React Developer',
  headlinePrefix: 'Building Digital Experiences.',
  headlineHighlight: 'Engineering Real-World Solutions.',
  heroDescription:
    "I'm a freelance full-stack developer building modern web applications, Flutter business software, and interactive digital experiences that help businesses grow.",
  aboutHeadline:
    'Independent developer turning business requirements into production software.',
  aboutDescription:
    "I'm a freelance developer passionate about building powerful digital products, business management systems, and modern web experiences. From complete e-commerce platforms to Flutter applications and interactive React interfaces, I turn real-world requirements into functional digital solutions.",
  location: 'Tiruchirappalli, Tamil Nadu, India',
  email: 'nidthishselvam@gmail.com',
  github: 'https://github.com/Nidthish',
  linkedin: 'https://www.linkedin.com/in/nidthish/',
  whatsapp: 'https://wa.me/916374518061',
  whatsappDisplay: '+91 63745 18061',
  portraitUrl: '/images/portrait-suit.jpg',
  portraitFallback: '/images/portrait-mobile.png',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', hoverBg: 'hover:bg-primary' },
  { label: 'Skills', href: '#skills', hoverBg: 'hover:bg-secondary' },
  { label: 'Projects', href: '#projects', hoverBg: 'hover:bg-mint' },
  { label: 'Services', href: '#services', hoverBg: 'hover:bg-tertiary' },
  { label: 'Journey', href: '#journey', hoverBg: 'hover:bg-primary' },
  { label: 'Leadership', href: '#leadership', hoverBg: 'hover:bg-secondary' },
  { label: 'Achievements', href: '#achievements', hoverBg: 'hover:bg-mint' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Flutter & ERP',
    description:
      'Cross-platform billing, GST reporting, stock tracking, and administrative tools.',
    bg: 'bg-primary',
    text: 'text-on-primary',
    iconName: 'Smartphone' as const,
  },
  {
    title: 'E-Commerce',
    description:
      'End-to-end online storefronts with order tracking, notifications, and responsive UI.',
    bg: 'bg-secondary',
    text: 'text-on-secondary',
    iconName: 'ShoppingBag' as const,
  },
  {
    title: 'Leadership',
    description:
      'President of IEI CSE Chapter, leading technical events, teams, and student engagement.',
    bg: 'bg-mint',
    text: 'text-on-mint',
    iconName: 'Users' as const,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    code: '01 / LANGUAGES',
    title: 'Languages',
    badgeColor: 'bg-secondary',
    iconName: 'Terminal',
    items: ['Java', 'JavaScript', 'Dart', 'Python', 'C'],
  },
  {
    id: 'frontend',
    code: '02 / FRONTEND',
    title: 'Frontend',
    badgeColor: 'bg-primary',
    iconName: 'Globe',
    items: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'Framer Motion / Motion',
      'GSAP',
    ],
  },
  {
    id: 'mobile',
    code: '03 / MOBILE',
    title: 'Mobile',
    badgeColor: 'bg-secondary',
    iconName: 'Smartphone',
    items: ['Flutter', 'Dart'],
  },
  {
    id: 'backend',
    code: '04 / BACKEND',
    title: 'Backend',
    badgeColor: 'bg-mint',
    iconName: 'Server',
    items: ['Java', 'Spring Boot', 'REST APIs'],
  },
  {
    id: 'database',
    code: '05 / DATABASE',
    title: 'Database',
    badgeColor: 'bg-tertiary',
    iconName: 'Database',
    items: ['MySQL', 'PostgreSQL', 'Oracle', 'Neon', 'Prisma'],
  },
  {
    id: 'tools',
    code: '06 / TOOLS & INFRASTRUCTURE',
    title: 'Tools & Infrastructure',
    badgeColor: 'bg-primary',
    iconName: 'Terminal',
    items: ['Git', 'GitHub', 'Firebase', 'Linux', 'Vercel', 'Cloudflare R2'],
  },
];

export const MASALA_SCREENSHOTS = [
  {
    id: 'dashboard',
    label: 'Dashboard & Analytics',
    src: '/images/masala-dashboard.png',
    alt: 'SK Masala SmartBill — Dashboard & Sales Analytics',
  },
  {
    id: 'billing',
    label: 'GST Billing',
    src: '/images/masala-billing.png',
    alt: 'SK Masala SmartBill — Create Invoice / GST Billing',
  },
  {
    id: 'print',
    label: 'A4 / A5 Invoice Print',
    src: '/images/masala-invoice-print.png',
    alt: 'SK Masala SmartBill — Invoice Saved & Direct Print Modal',
  },
  {
    id: 'products',
    label: 'Products & Stock',
    src: '/images/masala-products.jpg',
    alt: 'SK Masala SmartBill — Products Management & Stock Levels',
  },
  {
    id: 'edit-product',
    label: 'Edit Product',
    src: '/images/masala-edit-product.png',
    alt: 'SK Masala SmartBill — Edit Product & Pricing Modal',
  },
  {
    id: 'reports',
    label: 'Reports & GST',
    src: '/images/masala-reports.jpg',
    alt: 'SK Masala SmartBill — Reports & GST Analytics',
  },
];

export const ERP_MODULES: ErpModule[] = [
  {
    id: 'billing',
    tabLabel: '01. Billing & GST',
    accentBg: 'bg-primary',
    cards: [
      {
        tag: 'MODULE 01',
        title: 'GST Billing',
        description: 'Structured GST invoice creation for daily wholesale and retail orders.',
      },
      {
        tag: 'MODULE 02',
        title: 'GST Bill Generation',
        description: 'Automated tax-compliant bill preview and invoice output.',
      },
      {
        tag: 'MODULE 03',
        title: 'Billing Management',
        description: 'Centralized invoice lookup, status tracking, and billing history.',
      },
      {
        tag: 'MODULE 04',
        title: 'Tax Records',
        description: 'Organized tax-related records ready for reconciliation.',
      },
    ],
  },
  {
    id: 'products',
    tabLabel: '02. Product Management',
    accentBg: 'bg-secondary',
    cards: [
      {
        tag: 'CATALOGUE',
        title: 'Product Creation',
        description: 'Add and configure masala SKUs, pack sizes, and tax tiers.',
      },
      {
        tag: 'DETAILS',
        title: 'Product Information',
        description: 'Structured pricing, HSN/GST metadata, and item specifications.',
      },
      {
        tag: 'RECORDS',
        title: 'Product Records',
        description: 'Searchable master catalogue synced with billing.',
      },
      {
        tag: 'OPERATIONS',
        title: 'Product Operations',
        description: 'Fast updates, edits, and availability toggles.',
      },
    ],
  },
  {
    id: 'stock',
    tabLabel: '03. Stock Management',
    accentBg: 'bg-mint',
    cards: [
      {
        tag: 'INVENTORY',
        title: 'Inventory Management',
        description: 'Track raw and packaged masala stock levels in real time.',
      },
      {
        tag: 'MONITORING',
        title: 'Stock Monitoring',
        description: 'Spot low-inventory items before fulfillment bottlenecks occur.',
      },
      {
        tag: 'LEDGER',
        title: 'Stock Records',
        description: 'Audit-friendly logs of inward and outward stock movement.',
      },
      {
        tag: 'AVAILABILITY',
        title: 'Availability Control',
        description: 'Direct synchronization between stock and active billing.',
      },
    ],
  },
  {
    id: 'users',
    tabLabel: '04. User Management',
    accentBg: 'bg-tertiary',
    cards: [
      {
        tag: 'ACCESS',
        title: 'User Management',
        description: 'Create and administer staff accounts for billing and operations.',
      },
      {
        tag: 'PROFILES',
        title: 'User Records',
        description: 'Maintain structured user-related records across the company.',
      },
      {
        tag: 'GOVERNANCE',
        title: 'System Administration',
        description: 'Centralized management of authorized system users.',
      },
    ],
  },
  {
    id: 'analytics',
    tabLabel: '05. Financial & GST Analytics',
    accentBg: 'bg-primary',
    cards: [
      {
        tag: 'MONTHLY',
        title: 'Monthly Business Analysis',
        description: 'Month-by-month sales volume and operational summaries.',
      },
      {
        tag: 'YEARLY',
        title: 'Yearly Business Analysis',
        description: 'Annual performance comparison and long-term business insights.',
      },
      {
        tag: 'TAX',
        title: 'GST Analysis',
        description: 'Dedicated GST breakdown for streamlined tax reporting.',
      },
      {
        tag: 'REPORTING',
        title: 'Financial Insights',
        description: 'Actionable financial reporting built directly from live billing data.',
      },
    ],
  },
];

export const CASE_STUDIES: Record<'cakiess' | 'lollipop' | 'masala' | 'nearby' | 'resume', CaseStudyModalData> = {
  cakiess: {
    eyebrow: 'PROJECT 01 · CASE STUDY',
    title: 'Cakiess — E-Commerce Platform & Delivery App',
    liveUrl: 'https://www.cakiess.in',
    liveLabel: 'Visit cakiess.in',
    summary:
      'Cakiess (cakiess.in) is a production bakery e-commerce platform built to streamline online cake ordering, customer tracking, administrative fulfillment, and Flutter-powered delivery operations.',
    architecture:
      'Customer-facing Next.js storefront with product catalogue, dedicated cake product pages, shopping cart, checkout, and real-time customer order tracking, paired with notification infrastructure, an administrative application, and a dedicated Flutter delivery mobile app.',
    highlights: [
      'Product catalogue & cake product detail pages',
      'Shopping cart, streamlined checkout & customer order tracking',
      'Dedicated Flutter delivery mobile app for order dispatch & delivery updates',
      'Notification infrastructure & administrative management application',
    ],
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Firebase', 'Flutter (Delivery & Admin)', 'Vercel', 'Cloudflare R2'],
  },
  lollipop: {
    eyebrow: 'PROJECT 02 · CASE STUDY',
    title: 'Lollipop Cake Shop — E-Commerce Website & Delivery App',
    liveUrl: 'https://www.lollipopcakeshop.in',
    liveLabel: 'Visit lollipopcakeshop.in',
    summary:
      'Lollipop Cake Shop (lollipopcakeshop.in) is a custom e-commerce storefront designed to showcase specialty cakes and simplify online ordering, paired with a Flutter delivery mobile app for seamless fulfillment.',
    architecture:
      'Responsive storefront engineered with business-focused product presentation, clean category browsing, and a friction-free shopping experience, connected to a Flutter delivery mobile app for managing deliveries and status updates.',
    highlights: [
      'Custom e-commerce website development & product presentation',
      'Responsive layouts across mobile, tablet, and desktop',
      'Dedicated Flutter delivery mobile app for order fulfillment & status tracking',
      'Smooth online shopping & ordering experience',
    ],
    stack: ['React / Next.js', 'Flutter (Delivery App)', 'Responsive UI', 'E-Commerce Flow', 'Cloud Hosting'],
  },
  masala: {
    eyebrow: 'PROJECT 03 · CASE STUDY',
    title: 'SmartBill — Masala Company Billing & Business Management Platform',
    summary:
      'SmartBill is a comprehensive Flutter billing and business analytics platform developed for a masala company as part of a team with Sriram G, Nidthish S, and M. Yogesh Waran — unifying GST billing, A4/A5 PDF invoices, inventory control, and business analytics.',
    architecture:
      'Single-codebase Flutter application connecting daily billing directly to product categories, stock alerts, customer records, date-based analysis (yesterday, weekly, monthly, yearly, financial-year, and custom ranges), and PDF/Excel exports.',
    highlights: [
      'Smart GST billing, customer management, product search & A4/A5 PDF invoice generation',
      'Product categories, codes, pricing & real-time stock tracking with low-stock alerts',
      'Sales graphs, trends, highest-selling products & date-based financial analysis',
      'Invoice & GST reports with PDF, Excel exports, direct printing & graph saving',
    ],
    stack: ['Flutter', 'Dart', 'GST Billing', 'A4/A5 PDF & Excel Export', 'Inventory Control', 'Sales Analytics'],
  },
  nearby: {
    eyebrow: 'PROJECT 04 · CASE STUDY',
    title: 'Nearby App Finder + Job Tracker',
    summary:
      'A cross-platform Flutter mobile application paired with Spring Boot REST APIs and MySQL that enables users to discover nearby local jobs and services, create and manage job postings, and track applications end-to-end.',
    architecture:
      'Flutter client communicating with a Spring Boot backend over structured REST APIs and a relational MySQL database — handling location-filtered nearby job discovery, job creation workflows, and real-time application pipeline tracking.',
    highlights: [
      'Nearby Job & Service Discovery: Search and filter opportunities based on proximity and category',
      'Job Creation & Listing Management: Structured forms to post, edit, and publish job openings via REST APIs',
      'End-to-End Job Tracker: Track application stages (Applied, Interview, Offer) with instant status updates',
      'Persistent MySQL Storage: Reliable relational schema for users, job listings, and application history',
    ],
    stack: ['Flutter', 'Dart', 'Spring Boot', 'REST APIs', 'MySQL'],
  },
  resume: {
    eyebrow: 'CURRICULUM VITAE',
    title: 'Nidthish Selvam — Resume Summary',
    summary:
      'Freelance Full-Stack Developer | Flutter Developer | React Developer based in Tiruchirappalli, India.',
    architecture:
      'Specializing in real-world business management systems, custom e-commerce platforms, and interactive React web applications.',
    highlights: [
      'Education: B.E. Computer Science and Engineering — Saranathan College of Engineering (Expected 2028)',
      'Training: Java Full Stack Developer Trainee — T4TEQ Software Solutions (2026)',
      'Leadership: President — Institution of Engineers (India) CSE Chapter',
      'Shipped: Cakiess (cakiess.in), Lollipop Cake Shop (lollipopcakeshop.in), Masala Company ERP',
    ],
    stack: ['React.js', 'Flutter', 'Dart', 'Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'Prisma', 'Firebase', 'Cloudflare R2', 'Vercel'],
  },
};

export const SERVICES: ServiceItem[] = [
  {
    title: 'Problem Analysis & Custom Solutions',
    description:
      'I analyze your exact business bottlenecks first, then architect custom software tailored to your real workflow — never generic one-size-fits-all templates.',
    iconName: 'Compass',
    accentColor: 'primary',
  },
  {
    title: 'E-Commerce Platforms & Delivery Apps',
    description:
      'Complete online storefronts with product catalogues, checkout, order tracking, and dedicated Flutter delivery apps built for smooth fulfillment.',
    iconName: 'Store',
    accentColor: 'secondary',
  },
  {
    title: 'Custom Billing, GST & Inventory Systems',
    description:
      'Tailored Flutter desktop and mobile software unifying GST invoicing, stock monitoring, product records, and monthly/yearly business analytics.',
    iconName: 'Receipt',
    accentColor: 'mint',
  },
  {
    title: 'Full-Stack Web & Mobile Applications',
    description:
      'End-to-end React, Next.js, Flutter, and REST API applications engineered for speed, responsive UX, and long-term maintainability.',
    iconName: 'Layers',
    accentColor: 'tertiary',
  },
];

export const LEADERSHIP_EVENTS: LeadershipEvent[] = [
  {
    id: 'isro',
    badge: 'EVENT 01',
    badgeColor: 'bg-secondary',
    title: 'ISRO Scientist Event',
    description:
      'Organized and conducted a technical session featuring an ISRO scientist, managing coordination, student participation, and technical engagement.',
    image: '/images/event-isro.svg',
    alt: 'ISRO Scientist technical seminar organized for engineering students',
  },
  {
    id: 'gaming',
    badge: 'EVENT 02',
    badgeColor: 'bg-tertiary',
    title: 'Full-Scale Gaming Event',
    description:
      'Planned, organized, and coordinated a full-scale gaming event for students, overseeing logistics, team coordination, and participant experience.',
    image: '/images/event-gaming.svg',
    alt: 'Full-scale student gaming event organized by IEI CSE Chapter',
  },
  {
    id: 'welcome',
    badge: 'EVENT 03',
    badgeColor: 'bg-mint',
    title: 'First-Year Welcome & Refreshing Events',
    description:
      'Organized welcoming and refreshing activities for first-year students to foster community, connection, and a positive campus experience.',
    image: '/images/event-first-year.jpg',
    alt: 'First-year student welcome and interactive session conducted by Nidthish Selvam',
  },
];

export const LEADERSHIP_RESPONSIBILITIES = [
  'Organizing events for juniors and students',
  'Coordinating chapter activities',
  'Working with student teams',
  'Managing event responsibilities',
  'Encouraging student participation',
  'Leadership and communication',
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    category: 'PROFESSIONAL WORK',
    badgeColor: 'bg-primary',
    period: 'PRESENT',
    title: 'Independent Freelance Developer',
    description:
      'Building custom e-commerce platforms, Flutter business management software, and full-stack web applications for real clients.',
  },
  {
    category: 'LEADERSHIP',
    badgeColor: 'bg-mint',
    period: 'SECRETARY → PRESIDENT',
    title: 'President — Institution of Engineers (India) CSE Chapter',
    description:
      'Progressed from Secretary to President of the IEI CSE Chapter — leading chapter activities, organizing technical seminars, gaming events, and student engagement initiatives.',
  },
  {
    category: 'INTERNSHIP',
    badgeColor: 'bg-secondary',
    period: 'T4TEQ SOFTWARE SOLUTIONS',
    title: 'Java Full Stack Developer Intern — T4TEQ Software Solutions',
    description:
      'Completed a Java Full Stack internship, gaining hands-on experience with Core Java, introductory Spring Boot concepts, and MySQL fundamentals.',
  },
  {
    category: 'EDUCATION',
    badgeColor: 'bg-tertiary',
    period: 'EXPECTED 2028',
    title: 'B.E. Computer Science and Engineering',
    description: 'Saranathan College of Engineering, Tiruchirappalli.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01 — DISCOVER',
    title: 'Discover',
    description: "Understand the client's business and requirements.",
    badgeColor: 'bg-primary',
  },
  {
    step: '02 — PLAN',
    title: 'Plan',
    description: 'Design the technical architecture and project workflow.',
    badgeColor: 'bg-secondary',
  },
  {
    step: '03 — DESIGN',
    title: 'Design',
    description: 'Create the user experience and interface.',
    badgeColor: 'bg-mint',
  },
  {
    step: '04 — DEVELOP',
    title: 'Develop',
    description: 'Build the frontend, backend, mobile application, and integrations as required.',
    badgeColor: 'bg-tertiary',
  },
  {
    step: '05 — TEST',
    title: 'Test',
    description: 'Validate functionality, responsiveness, and performance.',
    badgeColor: 'bg-primary',
  },
  {
    step: '06 — DELIVER',
    title: 'Deliver',
    description: 'Deploy the finished product and provide agreed support.',
    badgeColor: 'bg-mint',
  },
];

export interface AchievementItem {
  badge: string;
  badgeColor: 'bg-primary' | 'bg-secondary' | 'bg-mint' | 'bg-tertiary';
  title: string;
  subtitle: string;
  details: string[];
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    badge: 'COMPETITION · 2026',
    badgeColor: 'bg-primary',
    title: "GYAN MITRA '26 — Mepco Schlenk Engineering College",
    subtitle: 'Total Cash Prize: ₹2,250',
    details: ['Winner — Code in Dark', 'Runner-up — Compile Clash'],
  },
  {
    badge: 'SOFTWARE CATEGORY · TOP 6',
    badgeColor: 'bg-secondary',
    title: 'Ramakrishna — Top 6 Finalist (Software Category)',
    subtitle: 'Duplicate File Detection System',
    details: [
      'Ranked in the Top 6 in the Software Category at Ramakrishna',
      'Built a content-based Duplicate File Detection solution that identifies identical files even when saved under different filenames',
    ],
  },
  {
    badge: 'HACKATHON · 2026',
    badgeColor: 'bg-mint',
    title: 'Smart India Hackathon 2026 — Internal Selection',
    subtitle: 'Team OG PowerHouse',
    details: [
      'Built an AI-powered artisan marketplace prototype (mobile-first e-commerce platform to bring artisans online)',
      'Presented system architecture, features, and implementation approach',
    ],
  },
  {
    badge: 'WORKSHOP · NIT TRICHY',
    badgeColor: 'bg-secondary',
    title: 'Cyber Security & Ethical Hacking',
    subtitle: "VORTEX '26 — National Institute of Technology, Tiruchirappalli",
    details: ['Hands-on national-level technical symposium workshop'],
  },
  {
    badge: 'WORKSHOP · AWS GENAI',
    badgeColor: 'bg-tertiary',
    title: 'Generative AI on AWS',
    subtitle: "GYAN MITRA '26",
    details: ['Participated in "Beyond ChatGPT: Building Generative AI Solutions on AWS"'],
  },
];
