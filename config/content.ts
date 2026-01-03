// ============================================
// PORTFOLIO CONFIGURATION
// Edit this file to customize your portfolio
// ============================================

export const siteConfig = {
  // Personal Information
  name: 'Yudi GF',
  title: 'Fullstack Developer',
  tagline: 'Building robust apps with Laravel & Vue',
  location: 'Indonesia',
  available: true, // Show "Available for work" badge
  
  // Branding
  brandName: 'Yudi GF',
  
  // Contact Information
  email: 'yudigf08@gmail.com',
  phone: '+62 898-800-1702',
  whatsapp: '628988001702', // Without + symbol
  
  // Social Links (leave empty string to hide)
  social: {
    github: 'https://github.com/yudigf',
    linkedin: '', // Kosongkan kalau tidak ada
    twitter: '', // Kosongkan kalau tidak ada
    instagram: 'https://instagram.com/yudigf08',
  },
  
  // Resume
  resumeFile: '/resume.pdf',
  resumeLastUpdated: 'January 2026',
  
  // SEO
  siteUrl: 'https://yourwebsite.com',
  siteTitle: 'Fullstack Developer Portfolio | Laravel & Vue.js Expert',
  siteDescription: 'Professional fullstack developer specializing in Laravel, Vue.js, Nuxt, and modern web technologies.',
  siteKeywords: 'fullstack developer, laravel, vue.js, nuxt, web development, portfolio',
  ogImage: '/og-image.png', // 1200x630px recommended
}

export const aboutConfig = {
  bio: [
    "I'm a passionate fullstack developer with expertise in <strong>Laravel</strong> and <strong>Vue.js</strong>. I specialize in building robust, scalable web applications that solve real-world problems.",
    "My journey in web development started with a curiosity about how things work under the hood. Over the years, I've honed my skills in both backend and frontend development, with a strong focus on creating seamless user experiences.",
    "I believe in writing clean, maintainable code and following best practices. Whether it's designing a database schema, building RESTful APIs, or crafting responsive UIs, I approach every project with attention to detail and a commitment to excellence."
  ],
  
  traits: [
    {
      icon: 'lightbulb',
      title: 'Problem Solver',
      description: 'Love tackling complex challenges and finding elegant solutions',
      color: 'blue'
    },
    {
      icon: 'zap',
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks',
      color: 'purple'
    },
    {
      icon: 'users',
      title: 'Team Player',
      description: 'Collaborate effectively with cross-functional teams',
      color: 'green'
    }
  ],
  
  frontendSkills: [
    { name: 'Vue.js & Nuxt', description: 'Building reactive SPAs and SSR applications' },
    { name: 'Tailwind CSS', description: 'Rapid UI development with utility-first CSS' },
    { name: 'JavaScript/TypeScript', description: 'Modern ES6+ features and type safety' },
  ],
  
  backendSkills: [
    { name: 'Laravel & PHP', description: 'Building robust APIs and web applications' },
    { name: 'JavaScript (Node.js)', description: 'Server-side JavaScript with Express and modern runtime' },
    { name: 'Ruby', description: 'Building web applications with Ruby on Rails' },
    { name: 'MySQL Database', description: 'Database design and optimization' },
    { name: 'RESTful API', description: 'Designing scalable API architectures' },
  ]
}

export const techStackConfig = {
  primary: [
    { emoji: '🔴', name: 'Laravel' },
    { emoji: '💚', name: 'Vue.js' },
    { emoji: '⚡', name: 'Nuxt' },
    { emoji: '🎨', name: 'Tailwind CSS' },
  ],
  
  core: [
    { emoji: '🗄️', name: 'MySQL' },
    { emoji: '🔌', name: 'RESTful API' },
    { emoji: '📊', name: 'Database Design' },
    { emoji: '🌿', name: 'Git' },
    { emoji: '🐘', name: 'Modern PHP' },
    { emoji: '🎯', name: 'HTML5/CSS3' },
  ]
}

export const projectsConfig = [
  {
    title: 'MoneyFlow',
    description: 'A personal finance application for tracking recurring bills, due dates, and payments. Features include bill categorization, status tracking (overdue, due soon), and payment history management.',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    imageColor: '#10b981', // Emerald green
    iconType: 'cart' as const, // Using cart for now as it relates to payments/money, though 'credit-card' would be better if available in the mapping logic later
    liveUrl: 'http://localhost:8000', // Local development URL
  },
  {
    title: 'POS Application',
    description: 'Modern Point of Sale system for small businesses with real-time inventory tracking, sales reporting, and multi-user support. Features include barcode scanning, receipt printing, and sales analytics dashboard.',
    technologies: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    imageColor: '#3b82f6',
    iconType: 'cart' as const,
    // Optional: Add these when you have real links
    // liveUrl: 'https://example.com',
    // githubUrl: 'https://github.com/...',
  },
  {
    title: 'Inventory System',
    description: 'Comprehensive inventory management solution with stock tracking, supplier management, and automated low-stock alerts. Includes purchase order management and stock movement history.',
    technologies: ['Laravel', 'Nuxt', 'MySQL', 'RESTful API'],
    imageColor: '#8b5cf6',
    iconType: 'package' as const,
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with product catalog, shopping cart, and secure checkout. Integrated with payment gateways and shipping providers for seamless transactions.',
    technologies: ['Laravel', 'Vue.js', 'Stripe', 'Tailwind CSS'],
    imageColor: '#ec4899',
    iconType: 'cart' as const,
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates, team collaboration features, and project tracking. Includes Kanban boards and time tracking capabilities.',
    technologies: ['Nuxt', 'Laravel', 'WebSockets', 'MySQL'],
    imageColor: '#10b981',
    iconType: 'package' as const,
  },
]

export const contactConfig = {
  heading: "Let's Work Together",
  subheading: "Have a project in mind? I'd love to hear about it.",
  
  infoCards: [
    { icon: 'clock', title: 'Response Time', value: 'Usually within 24 hours' },
    { icon: 'map-pin', title: 'Location', value: 'Indonesia (Remote)' },
    { icon: 'star', title: 'Availability', value: 'Open to new projects' },
  ]
}
