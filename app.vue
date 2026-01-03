<template>
  <div class="min-h-screen relative overflow-x-hidden">
    <!-- Animated Background Orbs -->
    <div class="fixed inset-0 -z-10">
      <div class="absolute inset-0 bg-gradient-to-br from-blue-900/5 via-purple-900/5 to-pink-900/5"></div>
      <div class="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </div>

    <!-- Navigation Bar -->
    <nav class="sticky top-0 z-50 backdrop-blur-xl bg-dark-bg/80 border-b border-dark-border">
      <div class="container mx-auto px-6">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Code2 :size="20" class="text-white" />
            </div>
            <span class="font-bold text-lg gradient-text">{{ config.brandName }}</span>
          </NuxtLink>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-8">
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
            <NuxtLink to="/about" class="nav-link">About</NuxtLink>
            <NuxtLink to="/projects" class="nav-link">Projects</NuxtLink>
            <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
          </div>

          <!-- Social Icons + Mobile Menu Button -->
          <div class="flex items-center gap-3">
            <a v-if="config.social.github" :href="config.social.github" target="_blank" class="icon-btn hidden sm:flex">
              <Github :size="20" />
            </a>
            <a v-if="config.social.linkedin" :href="config.social.linkedin" target="_blank" class="icon-btn hidden sm:flex">
              <Linkedin :size="20" />
            </a>
            
            <!-- Mobile Menu Button -->
            <button @click="toggleMenu" class="md:hidden icon-btn" aria-label="Toggle menu">
              <Menu v-if="!mobileMenuOpen" :size="20" />
              <X v-else :size="20" />
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-dark-border">
            <div class="flex flex-col gap-3">
              <NuxtLink to="/" @click="closeMenu" class="mobile-nav-link">
                <Home :size="18" />
                <span>Home</span>
              </NuxtLink>
              <NuxtLink to="/about" @click="closeMenu" class="mobile-nav-link">
                <User :size="18" />
                <span>About</span>
              </NuxtLink>
              <NuxtLink to="/projects" @click="closeMenu" class="mobile-nav-link">
                <Layers :size="18" />
                <span>Projects</span>
              </NuxtLink>
              <NuxtLink to="/contact" @click="closeMenu" class="mobile-nav-link">
                <Mail :size="18" />
                <span>Contact</span>
              </NuxtLink>
              
              <!-- Mobile Social Links -->
              <div class="flex gap-3 pt-3 border-t border-dark-border">
                <a v-if="config.social.github" :href="config.social.github" target="_blank" class="icon-btn flex-1 justify-center">
                  <Github :size="20" />
                </a>
                <a v-if="config.social.linkedin" :href="config.social.linkedin" target="_blank" class="icon-btn flex-1 justify-center">
                  <Linkedin :size="20" />
                </a>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </nav>

    <!-- Page Content -->
    <NuxtPage />

    <!-- Footer -->
    <footer class="border-t border-dark-border py-8 mt-20">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Code2 :size="16" class="text-white" />
            </div>
            <span class="font-semibold text-sm md:text-base">{{ config.title }}</span>
          </div>
          
          <p class="text-gray-400 text-xs md:text-sm text-center">
            © {{ currentYear }} {{ config.name }}. Built with ❤️ using Nuxt 3 & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
/**
 * Main App Layout
 * Contains navigation, page content, and footer
 */
import { ref, onMounted } from 'vue'
import { Code2, Github, Linkedin, Menu, X, Home, User, Layers, Mail } from 'lucide-vue-next'
import { siteConfig } from '~/config/content'

// Config
const config = siteConfig
const currentYear = new Date().getFullYear()

// Mobile menu state
const mobileMenuOpen = ref(false)

const toggleMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMenu = () => {
  mobileMenuOpen.value = false
}

// Close mobile menu on route change
onMounted(() => {
  const router = useRouter()
  router.beforeEach(() => {
    mobileMenuOpen.value = false
  })
})
</script>

