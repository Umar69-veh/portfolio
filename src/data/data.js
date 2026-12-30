export const profile = {
  name: 'Umar Saleem',
  role: 'Full Stack Web Developer',
  taglineWords: [
    'Full Stack Web Developer',
    'MERN Stack Engineer',
    'React.js & Next.js Specialist',
    'Freelance Developer',
  ],
  summary:
    "I design and build fast, reliable web applications end-to-end — from database schema to pixel-perfect interfaces. Specializing in modern full-stack engineering, I combine technical expertise with real, shipped projects for freelance clients.",
  location: 'Vehari, Punjab, Pakistan',
  email: 'dev.umarsaleem4@gmail.com',
  github: 'https://github.com/umar69-veh',
  linkedin: 'https://www.linkedin.com/in/umar-saleem-32601838b/',

  resumeUrl: '#',
}

export const stats = [
  { label: 'Projects Shipped', value: 12 },
  { label: 'Technologies', value: 15 },
  { label: 'Client Satisfaction', value: '100%' },
  { label: 'Code Quality', value: '99%' },
]

export const highlights = [
  {
    title: 'Full Stack Web Engineering',
    subtitle: 'Production Web Applications & Portals',
    period: '2023 — Present',
    detail: 'Specialized in React, Next.js, Node.js, Express, MongoDB, PostgreSQL, and Supabase web applications.',
  },
]

export const strengths = [
  { title: 'Problem Solver', detail: 'I break complex requirements into clean, testable increments.' },
  { title: 'Fast Learner', detail: 'Comfortable picking up new stacks, APIs, and tools under deadline pressure.' },
  { title: 'Detail Oriented', detail: 'Pixel-perfect UI and edge-case-aware backend logic, every time.' },
  { title: 'Clear Communicator', detail: 'I document decisions and keep clients updated at every milestone.' },
]

export const skills = {
  'Frontend': [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 92 },
    { name: 'JavaScript (ES6+)', level: 90 },
    { name: 'TypeScript', level: 88 },
    { name: 'React.js', level: 88 },
    { name: 'Next.js', level: 88 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Bootstrap 5', level: 88 },
  ],
  'Backend': [
    { name: 'Node.js', level: 85 },
    { name: 'Express.js', level: 85 },
    { name: 'MongoDB', level: 82 },
    { name: 'PostgreSQL', level: 84 },
    { name: 'Supabase', level: 86 },
    { name: 'Firebase', level: 85 },
    { name: 'SQL', level: 85 },
    { name: 'REST APIs', level: 88 },
  ],
  'Tools': [
    { name: 'Antigravity', level: 92 },
    { name: 'Claude', level: 90 },
    { name: 'Git', level: 88 },
    { name: 'GitHub', level: 88 },
    { name: 'VS Code', level: 95 },
    { name: 'Postman', level: 80 },
  ],
}

export const projects = [
  {
    title: 'Omni LMS & Portal System',
    description:
      'A full-featured Learning Management System and educational portal for course administration, student tracking, interactive modules, and real-time learning analytics.',
    tags: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    image: '/images/omni-lms.png',

    accent: 'from-cyan-500 to-blue-600',
    github: 'https://github.com/UmarAjmal/Omni-LMS',
    featured: true,
  },
  {
    title: 'Skin Lab — Clinic Management',
    description:
      'A comprehensive clinical management portal for skincare and dermatology clinics featuring patient records, treatment plans, appointment booking, and diagnostic stats.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    image: '/images/skin-lab.png',

    accent: 'from-emerald-500 to-teal-600',
    github: 'https://github.com/Umar69-veh/Skin-Lab',
    featured: true,
  },
  {
    title: 'Furniture Store Portal',
    description:
      'An elegant luxury furniture shop and e-commerce portal with dynamic product showcase catalog, interactive shopping cart, responsive design, and order management.',
    tags: ['React.js', 'JavaScript', 'CSS3', 'Tailwind CSS', 'REST API'],
    image: '/images/furniture-store.png',

    accent: 'from-amber-500 to-orange-600',
    github: 'https://github.com/Umar69-veh/furniture-store',
    featured: true,
  },
  {
    title: 'Shaheen Model School Portal',
    description:
      'An integrated educational school management portal for student record management, timetable scheduling, attendance tracking, and academic reporting.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Educational UI'],
    image: '/images/shaheen-school.png',

    accent: 'from-blue-600 to-indigo-600',
    github: 'https://github.com/Umar69-veh/Saheen-Model-School',
    featured: false,
  },
  {
    title: 'Kareem Marquee Booking System',
    description:
      'A venue & event management system for marquee hall reservations, event calendar schedules, package selection, and customer booking management.',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Booking System'],
    image: '/images/kareem-marquee.png',

    accent: 'from-purple-600 to-pink-600',
    github: 'https://github.com/Umar69-veh/Kareem-Marquee',
    featured: false,
  },
  {
    title: 'Smart Study Planner',
    description:
      'A full MERN stack productivity platform that helps students plan study sessions, track progress, and stay accountable with a clean, distraction-free dashboard.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    image: '/images/smart-study-planner.png',

    accent: 'from-violet-500 to-indigo-500',
    github: 'https://github.com/umar69-veh',
    featured: false,
  },
]

export const services = [
  {
    title: 'Responsive Website Development',
    desc: 'Pixel-perfect, mobile-first websites that look great on every screen size.',
    icon: 'MonitorSmartphone',
  },
  {
    title: 'React Development',
    desc: 'Modern, component-driven interfaces built with React and best practices.',
    icon: 'Atom',
  },
  {
    title: 'MERN Stack Development',
    desc: 'End-to-end web applications — database, API, and frontend, fully integrated.',
    icon: 'Layers',
  },
  {
    title: 'Bug Fixing & Debugging',
    desc: 'Fast, reliable diagnosis and resolution of frontend and backend issues.',
    icon: 'Bug',
  },
  {
    title: 'API Integration',
    desc: 'Seamless integration of third-party and custom REST APIs into your product.',
    icon: 'Plug',
  },
  {
    title: 'Landing Pages',
    desc: 'High-converting, fast-loading landing pages built for launches and campaigns.',
    icon: 'Rocket',
  },
]

export const experience = [
  {
    title: 'Freelance Full Stack Developer',
    org: 'Self-Employed',
    period: '2024 — Present',
    detail: 'Delivering production MERN & Next.js web applications, custom management portals, and responsive websites for freelance clients.',
  },
  {
    title: 'Full Stack Web Engineer',
    org: 'Independent Projects & Systems',
    period: '2023 — Present',
    detail: 'Architecting end-to-end web applications with React, Node.js, Express, REST APIs, and modern relational/NoSQL databases.',
  },
  {
    title: 'Web Application Developer',
    org: 'Client & Personal Projects',
    period: '2023 — Present',
    detail: 'Built and deployed multiple production web apps, LMS systems, clinic management portals, and e-commerce platforms.',
  },
]

export const whyHireMe = [
  { title: 'Clean Code', desc: 'Readable, maintainable, well-structured code every time.', icon: 'Code2' },
  { title: 'Fast Delivery', desc: 'Efficient workflow that respects your deadlines.', icon: 'Zap' },
  { title: 'Responsive Design', desc: 'Flawless experience across mobile, tablet, and desktop.', icon: 'Smartphone' },
  { title: 'Modern UI', desc: 'Contemporary, on-trend interfaces that feel premium.', icon: 'Sparkles' },
  { title: 'SEO Friendly', desc: 'Built with semantic markup and performance in mind.', icon: 'TrendingUp' },
  { title: 'Client Satisfaction', desc: 'Clear communication and revisions until you\u2019re happy.', icon: 'HeartHandshake' },
]

export const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Startup Founder',
    avatar: '/images/client-sarah.png',
    quote:
      'Umar delivered our MVP ahead of schedule with clean, well-documented code. Communication was excellent throughout the project.',
  },
  {
    name: 'David Chen',
    role: 'Product Manager, SaaS Startup',
    avatar: '/images/client-david.png',
    quote:
      'Extremely detail-oriented and responsive to feedback. The final product exceeded what we scoped out initially.',
  },
  {
    name: 'Ayesha Raza',
    role: 'Small Business Owner',
    avatar: '/images/client-ayesha.png',
    quote:
      'Our website looks incredibly professional now. Umar understood exactly what we needed and delivered a fast, modern site.',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
