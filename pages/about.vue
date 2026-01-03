<template>
  <div class="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12 sm:mb-16 fade-in-up">
        <h1 class="text-4xl sm:text-5xl font-bold mb-4 sm:mb-6">About Me</h1>
        <p class="text-lg sm:text-xl text-gray-400">Get to know me better</p>
      </div>

      <!-- Personality Cards -->
      <div class="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16 fade-in">
        <div v-for="trait in aboutConfig.traits" :key="trait.title" class="bento-card text-center group">
          <div class="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mb-4 group-hover:scale-110 transition-transform"
            :class="`bg-${trait.color}-500/10`">
            <component :is="traitIcons[trait.icon as keyof typeof traitIcons]" :size="isMobile ? 28 : 32" :class="`text-${trait.color}-400`" />
          </div>
          <h3 class="text-lg sm:text-xl font-bold mb-2">{{ trait.title }}</h3>
          <p class="text-gray-400 text-sm">{{ trait.description }}</p>
        </div>
      </div>

      <!-- Bio -->
      <div class="bento-card mb-8 sm:mb-12 fade-in">
        <h2 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">My Journey</h2>
        <div class="space-y-4 text-gray-300 leading-relaxed">
          <p v-for="(paragraph, index) in aboutConfig.bio" :key="index" class="text-sm sm:text-base" v-html="paragraph">
          </p>
        </div>
      </div>

      <!-- Skills Detail -->
      <div class="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12 fade-in">
        <div class="bento-card">
          <h3 class="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-3">
            <Code2 :size="24" class="text-accent" />
            <span>Frontend</span>
          </h3>
          <ul class="space-y-3">
            <li v-for="skill in aboutConfig.frontendSkills" :key="skill.name" class="flex items-start gap-3">
              <Check :size="20" class="text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <div class="font-semibold text-sm sm:text-base">{{ skill.name }}</div>
                <div class="text-xs sm:text-sm text-gray-400">{{ skill.description }}</div>
              </div>
            </li>
          </ul>
        </div>

        <div class="bento-card">
          <h3 class="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-3">
            <Database :size="24" class="text-purple-400" />
            <span>Backend</span>
          </h3>
          <ul class="space-y-3">
            <li v-for="skill in aboutConfig.backendSkills" :key="skill.name" class="flex items-start gap-3">
              <Check :size="20" class="text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <div class="font-semibold text-sm sm:text-base">{{ skill.name }}</div>
                <div class="text-xs sm:text-sm text-gray-400">{{ skill.description }}</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center fade-in">
        <p class="text-gray-400 mb-6 text-sm sm:text-base">Interested in working together?</p>
        <NuxtLink to="/contact" class="btn-primary inline-flex">
          <Mail :size="20" />
          <span>Get in Touch</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Lightbulb, Zap, Users, Code2, Database, Check, Mail } from 'lucide-vue-next'
import { aboutConfig } from '~/config/content'

const isMobile = ref(false)

// Icon mapping for traits
const traitIcons = {
  lightbulb: Lightbulb,
  zap: Zap,
  users: Users
}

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
