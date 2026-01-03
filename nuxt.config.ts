// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  
  modules: [
    '@nuxtjs/tailwindcss'
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Fullstack Developer Portfolio | Laravel & Vue.js Expert',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Professional fullstack developer portfolio specializing in Laravel, Vue.js, Nuxt, and modern web technologies. Building robust, scalable applications.' 
        },
        // OpenGraph
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Fullstack Developer Portfolio | Laravel & Vue.js Expert' },
        { property: 'og:description', content: 'Professional fullstack developer specializing in Laravel, Vue.js, Nuxt, and modern web technologies.' },
        { property: 'og:url', content: 'https://yourwebsite.com' },
        { property: 'og:image', content: 'https://yourwebsite.com/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:site_name', content: 'Fullstack Developer Portfolio' },
        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Fullstack Developer Portfolio | Laravel & Vue.js Expert' },
        { name: 'twitter:description', content: 'Professional fullstack developer specializing in Laravel, Vue.js, Nuxt, and modern web technologies.' },
        { name: 'twitter:image', content: 'https://yourwebsite.com/og-image.png' },
        // Additional SEO
        { name: 'author', content: 'Your Name' },
        { name: 'keywords', content: 'fullstack developer, laravel, vue.js, nuxt, web development, portfolio, javascript, php' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'canonical', href: 'https://yourwebsite.com' }
      ]
    }
  },

  typescript: {
    strict: true,
    typeCheck: false
  }
})
