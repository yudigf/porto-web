# Nuxt 3 Fullstack Developer Portfolio

A modern, fully responsive portfolio website built with Nuxt 3, TypeScript, and Tailwind CSS. Features a dark Bento Grid design with smooth animations, mobile hamburger menu, and multi-page structure.

![Portfolio Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Nuxt Version](https://img.shields.io/badge/Nuxt-3.14-00DC82)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6)

## ✨ Features

### 🎨 Design & UI
- **Dark Mode Bento Grid** - Modern card-based layout
- **Glassmorphism Navigation** - Sticky navbar with backdrop blur
- **Gradient Effects** - Blue to purple gradients throughout
- **Smooth Animations** - Fade-in on scroll, hover effects, transitions
- **Emoji Icons** - Visual appeal on tech tags
- **Responsive Design** - Mobile-first approach

### 📱 Mobile Experience
- **Hamburger Menu** - Smooth slide-in navigation for mobile
- **Touch-Friendly** - Optimized button sizes and spacing
- **Adaptive Typography** - Scales from mobile to desktop
- **Flexible Grids** - Single column on mobile, multi-column on desktop

### 🎭 Animations
- **Fade-in on Scroll** - Intersection Observer API
- **Slide-up Hero** - Entrance animation
- **Hover Effects** - Cards lift, buttons scale
- **Smooth Transitions** - 0.6s easing on all animations
- **Pulsing Background** - Animated gradient orbs

### 🌐 Pages
1. **Home (/)** - Landing page with previews
2. **About (/about)** - Detailed bio and skills breakdown
3. **Projects (/projects)** - Complete project showcase
4. **Contact (/contact)** - Multiple contact methods

## 🛠️ Tech Stack

- **Framework:** Nuxt 3 (v3.14.159)
- **Language:** TypeScript (v5.6.3)
- **Styling:** Tailwind CSS (v6.12.2)
- **Icons:** Lucide Vue Next (v0.460.0)
- **Package Manager:** npm

## 📂 Project Structure

```
D:\fullstack-portofolio/
├── app.vue                    # Main layout wrapper (nav + footer)
├── pages/
│   ├── index.vue             # Home page
│   ├── about.vue             # About Me page
│   ├── projects.vue          # Projects showcase
│   └── contact.vue           # Contact page
├── components/
│   └── ProjectCard.vue       # Reusable project card component
├── assets/
│   └── css/
│       └── main.css          # Global styles + animations
├── nuxt.config.ts            # Nuxt configuration
├── tailwind.config.js        # Tailwind theme configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd D:\fullstack-portofolio

# Install dependencies
npm install
```

### Development

```bash
# Start dev server (http://localhost:3000)
npm run dev
```

### Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 Pages Overview

### 🏠 Home Page (`/`)
**Sections:**
- Hero with animated avatar and CTA buttons
- Tech Stack preview (Primary Stack + Core Skills)
- Featured Projects (2 projects)
- Links to detailed pages

**Purpose:** Landing page to showcase highlights and drive traffic to other pages

### 👤 About Page (`/about`)
**Content:**
- 3 Personality trait cards (Problem Solver, Fast Learner, Team Player)
- Detailed bio section ("My Journey")
- Frontend skills breakdown (Vue.js, Tailwind, TypeScript)
- Backend skills breakdown (Laravel, MySQL, RESTful API)
- CTA to contact page

**Purpose:** Detailed information about background and expertise

### 💼 Projects Page (`/projects`)
**Content:**
- **POS Application** - Point of Sale system
- **Inventory System** - Stock management
- **E-Commerce Platform** - Online store
- **Task Management App** - Project tracking
- CTA for new project inquiries

**Purpose:** Complete portfolio showcase

### 📧 Contact Page (`/contact`)
**Content:**
- Email contact button
- WhatsApp contact button
- Social media links (GitHub, LinkedIn, Twitter, Instagram)
- Info cards (Response Time, Location, Availability)

**Purpose:** Easy contact methods for potential clients

## 🎨 Customization Guide

### Update Contact Information

**Email** - Edit `pages/contact.vue`:
```vue
<a href="mailto:YOUR_EMAIL@example.com" class="contact-btn">
```

**WhatsApp** - Edit `pages/contact.vue`:
```vue
<a href="https://wa.me/YOUR_PHONE_NUMBER" target="_blank">
```

**Social Links** - Edit both `app.vue` (navbar) and `pages/contact.vue`:
```vue
<a href="https://github.com/YOUR_USERNAME" target="_blank">
<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">
<a href="https://twitter.com/YOUR_HANDLE" target="_blank">
<a href="https://instagram.com/YOUR_HANDLE" target="_blank">
```

### Update Personal Information

**Bio** - Edit `pages/about.vue`, section "My Journey":
```vue
<p>Your bio text here...</p>
```

**Branding** - Edit `app.vue` line ~19:
```vue
<span class="font-bold text-lg gradient-text">YourName</span>
```

### Add More Projects

Edit `pages/projects.vue`, add a new `ProjectCard`:
```vue
<ProjectCard
  title="Your Project Name"
  description="Project description here..."
  :technologies="['Tech1', 'Tech2', 'Tech3']"
  image-color="#yourcolor"
  icon-type="cart" // or "package"
/>
```

**Available Colors:**
- Blue: `#3b82f6`, `#2563eb`
- Purple: `#8b5cf6`, `#7c3aed`
- Pink: `#ec4899`, `#db2777`
- Green: `#10b981`, `#059669`
- Orange: `#f97316`, `#ea580c`

## 🎯 Key Features Explained

### Mobile Hamburger Menu
- Appears on screens < 768px
- Smooth slide-in animation
- Icon-based menu items with Lucide icons
- Auto-closes on route change
- Includes social links

**Implementation:** Vue 3 Composition API with reactive state and Transition component

### Fade-in Scroll Animations
- Uses Intersection Observer API
- Triggers when element enters viewport (10% threshold)
- Two animation types:
  - `.fade-in` - opacity only
  - `.fade-in-up` - opacity + slide up 30px
- Smooth 0.6s transitions

**Usage:**
```vue
<div class="fade-in-up">
  <!-- Your content -->
</div>
```

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Adaptive typography, spacing, and layouts
- Touch-friendly buttons (min 44px height)

## 🌈 Color Palette

- **Background:** #0a0a0a (Ultra dark)
- **Cards:** #111111 (Dark gray)
- **Borders:** #1f1f1f (Subtle gray)
- **Primary Accent:** #3b82f6 (Blue)
- **Secondary Accent:** #8b5cf6 (Purple)
- **Success:** #10b981 (Green)
- **Warning:** #f97316 (Orange)

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
npm run generate     # Generate static site

# Utilities
npm run postinstall  # Prepare Nuxt (auto-runs after install)
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build command
npm run build

# Publish directory
.output/public
```

### Manual
```bash
# Build static site
npm run generate

# Upload .output/public to your host
```

## 🎓 Learning Resources

- [Nuxt 3 Documentation](https://nuxt.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [Vue 3 Documentation](https://vuejs.org)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 💡 Tips

### Performance
- Use `npm run build` before deploying
- Enable compression on your hosting
- Consider using CDN for assets

### SEO
- Update meta tags in `nuxt.config.ts`
- Add Open Graph images
- Create a sitemap

### Accessibility
- All navigation is keyboard accessible
- Focus states are visible
- Touch targets are >44px
- Semantic HTML used throughout

---

**Built with ❤️ using Nuxt 3 & Tailwind CSS**

For questions or support, check the [Nuxt 3 documentation](https://nuxt.com) or [create an issue](https://github.com/your-repo/issues).

A modern, dark-themed portfolio website built with Nuxt 3 and Tailwind CSS, featuring a Bento Grid design.

## Tech Stack

- **Framework:** Nuxt 3
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide Vue Next
- **Package Manager:** npm

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start dev server on http://localhost:3000
npm run dev
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

- ✨ Dark mode Bento Grid design
- 🎨 Gradient text effects and smooth animations
- 📱 Fully responsive layout
- 🚀 Built with Vue 3 Composition API and `<script setup>` syntax
- 💼 Project showcase with hover effects
- 🛠️ Tech stack display with skill tags

## Project Structure

```
nuxt-portfolio/
├── assets/
│   └── css/
│       └── main.css          # Global styles and Tailwind directives
├── components/
│   └── ProjectCard.vue       # Reusable project card component
├── app.vue                   # Main application layout
├── nuxt.config.ts           # Nuxt configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Customization

- Edit `app.vue` to modify content and layout
- Update `tailwind.config.js` to customize colors and theme
- Add new components in the `components/` directory
- Modify `assets/css/main.css` for global styles

## Windows Compatibility

All scripts in `package.json` are Windows-compatible and will work in PowerShell or CMD.
