<template>
  <div class="min-h-screen bg-dark-bg relative overflow-x-hidden" style="background-color: #0a0a0a !important; color: #f3f4f6;">
    <!-- Animated Background -->
    <div class="fixed inset-0 -z-10" style="background-color: #0a0a0a;">
      <div class="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-purple-900/5 to-pink-900/5"></div>
      <div class="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </div>

    <div class="container mx-auto px-4 sm:px-6 py-20">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Error Icon -->
        <div class="mb-8 fade-in-up">
          <div class="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-orange-500 to-red-600 rounded-full mb-6">
            <AlertTriangle :size="isMobile ? 48 : 64" class="text-white" />
          </div>
        </div>

        <!-- Error Message -->
        <div class="fade-in">
          <h1 class="text-6xl sm:text-8xl font-bold mb-4 gradient-text">404</h1>
          <h2 class="text-2xl sm:text-3xl font-bold mb-4">Page Not Found</h2>
          <p class="text-gray-400 mb-8 text-sm sm:text-base max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/" class="btn-primary inline-flex">
              <Home :size="20" />
              <span>Back to Home</span>
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary inline-flex">
              <Mail :size="20" />
              <span>Contact Me</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Helpful Links -->
        <div class="mt-12 fade-in">
          <p class="text-gray-500 text-sm mb-4">You might be looking for:</p>
          <div class="flex flex-wrap justify-center gap-3">
            <NuxtLink to="/about" class="text-accent hover:underline text-sm">About</NuxtLink>
            <span class="text-gray-600">•</span>
            <NuxtLink to="/projects" class="text-accent hover:underline text-sm">Projects</NuxtLink>
            <span class="text-gray-600">•</span>
            <NuxtLink to="/contact" class="text-accent hover:underline text-sm">Contact</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { AlertTriangle, Home, Mail } from 'lucide-vue-next'

const isMobile = ref(false)

onMounted(() => {
  isMobile.value = window.innerWidth < 640
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  }, observerOptions)

  document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
    observer.observe(el)
  })
})
</script>

<style scoped>
/* Force immediate dark background - prevent any white flash */
* {
  background-color: #0a0a0a;
}

div, section, main, html, body {
  background-color: #0a0a0a !important;
  color: #f3f4f6 !important;
}

/* Override any white backgrounds */
:deep(*) {
  background-color: transparent;
}
</style>
