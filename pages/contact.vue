<template>
  <div class="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12 sm:mb-16 fade-in-up">
        <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6">
          <MessageSquare :size="isMobile ? 32 : 40" class="text-white" />
        </div>
        <h1 class="text-4xl sm:text-5xl font-bold mb-4 sm:mb-6">{{ contactConfig.heading }}</h1>
        <p class="text-lg sm:text-xl text-gray-400">{{ contactConfig.subheading }}</p>
      </div>

      <!-- Contact Methods -->
      <div class="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12 fade-in">
        <a :href="`mailto:${config.email}`" class="contact-btn">
          <div class="flex items-center gap-4 w-full">
            <div class="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <Mail :size="24" class="text-blue-400" />
            </div>
            <div class="text-left flex-1">
              <div class="text-xs text-gray-500">Email</div>
              <div class="font-semibold text-sm sm:text-base break-all">{{ config.email }}</div>
            </div>
          </div>
        </a>
        
        <a :href="`https://wa.me/${config.whatsapp}`" target="_blank" class="contact-btn">
          <div class="flex items-center gap-4 w-full">
            <div class="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
              <MessageCircle :size="24" class="text-green-400" />
            </div>
            <div class="text-left flex-1">
              <div class="text-xs text-gray-500">WhatsApp</div>
              <div class="font-semibold text-sm sm:text-base">{{ config.phone }}</div>
            </div>
          </div>
        </a>
      </div>

      <!-- Resume Download -->
      <div class="mb-8 sm:mb-12 fade-in text-center">
        <a :href="config.resumeFile" download class="btn-primary inline-flex">
          <Download :size="20" />
          <span>Download Resume</span>
        </a>
        <p class="text-xs text-gray-500 mt-2">PDF • Last updated: {{ config.resumeLastUpdated }}</p>
      </div>

      <!-- Social Links -->
      <div class="bento-card text-center fade-in">
        <h3 class="text-xl sm:text-2xl font-bold mb-6">Connect With Me</h3>
        <div class="flex flex-wrap justify-center gap-4">
          <a v-if="config.social.github" :href="config.social.github" target="_blank" class="social-btn" aria-label="GitHub">
            <Github :size="24" />
          </a>
          <a v-if="config.social.linkedin" :href="config.social.linkedin" target="_blank" class="social-btn" aria-label="LinkedIn">
            <Linkedin :size="24" />
          </a>
          <a v-if="config.social.twitter" :href="config.social.twitter" target="_blank" class="social-btn" aria-label="Twitter">
            <Twitter :size="24" />
          </a>
          <a v-if="config.social.instagram" :href="config.social.instagram" target="_blank" class="social-btn" aria-label="Instagram">
            <Instagram :size="24" />
          </a>
        </div>
      </div>

      <!-- Additional Info -->
      <div class="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 fade-in">
        <div v-for="card in contactConfig.infoCards" :key="card.title" class="bento-card text-center">
          <component :is="infoIconMap[card.icon as keyof typeof infoIconMap]" :size="32" class="text-accent mx-auto mb-3" />
          <h4 class="font-semibold mb-2 text-sm sm:text-base">{{ card.title }}</h4>
          <p class="text-xs sm:text-sm text-gray-400">{{ card.value }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Contact Page
 * Displays contact methods, social links, and availability info
 */
import { 
  MessageSquare, Mail, MessageCircle, Github, Linkedin, 
  Twitter, Instagram, Clock, MapPin, Star, Download 
} from 'lucide-vue-next'
import { siteConfig, contactConfig } from '~/config/content'
import { useMobile } from '~/composables/useMobile'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

// Config
const config = siteConfig

// Icon Map
const infoIconMap = {
  clock: Clock,
  'map-pin': MapPin,
  star: Star
}

// Composables
const { isMobile } = useMobile()
useScrollAnimation()
</script>

