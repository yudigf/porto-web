<template>
  <div>
    <!-- Hero Section -->
    <section class="container mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-32">
      <div class="max-w-6xl mx-auto">
        <div class="text-center fade-in-up">
          <!-- Avatar -->
          <div class="flex justify-center mb-6 sm:mb-8">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div class="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center ring-4 ring-blue-500/20">
                <Code2 :size="isMobile ? 48 : 64" class="text-white" />
              </div>
            </div>
          </div>
          
          <!-- Welcome Badge -->
          <div class="inline-block mb-4">
            <span class="px-3 sm:px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-full text-xs sm:text-sm font-medium">
              👋 Welcome to my portfolio
            </span>
          </div>
          
          <!-- Headline -->
          <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 sm:mb-6 leading-tight">
            <span class="gradient-text">{{ config.title }}</span>
            <br>
            <span class="text-gray-300 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">(Laravel & Vue)</span>
          </h1>
          
          <!-- Tagline -->
          <p class="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4">
            Crafting <span class="text-accent font-semibold">modern</span>, <span class="text-purple-400 font-semibold">scalable</span> web applications with clean code and industry best practices
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4">
            <NuxtLink to="/projects" class="btn-primary">
              <Rocket :size="20" />
              <span>View Projects</span>
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary">
              <Mail :size="20" />
              <span>Get in Touch</span>
            </NuxtLink>
          </div>

          <!-- Status Badges -->
          <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500">
            <div v-if="config.available" class="flex items-center justify-center gap-2">
              <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Available for work</span>
            </div>
            <div class="flex items-center justify-center gap-2">
              <MapPin :size="16" />
              <span>Remote / {{ config.location }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack Preview -->
    <section class="container mx-auto px-4 sm:px-6 py-12 sm:py-20 fade-in">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8 sm:mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">Tech Stack</h2>
          <p class="text-gray-400 text-sm sm:text-base">Technologies I work with</p>
        </div>
        
        <div class="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <!-- Primary Technologies -->
          <div class="bento-card group">
            <div class="flex items-center gap-3 mb-4 sm:mb-6">
              <div class="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles :size="isMobile ? 20 : 24" class="text-white" />
              </div>
              <h3 class="text-lg sm:text-2xl font-bold">Primary Stack</h3>
            </div>
            <div class="flex flex-wrap gap-2 sm:gap-3">
              <span v-for="tech in techStack.primary" :key="tech.name" class="tag-lg text-sm sm:text-base">
                {{ tech.emoji }} {{ tech.name }}
              </span>
            </div>
          </div>

          <!-- Core Skills -->
          <div class="bento-card group">
            <div class="flex items-center gap-3 mb-4 sm:mb-6">
              <div class="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cpu :size="isMobile ? 20 : 24" class="text-white" />
              </div>
              <h3 class="text-lg sm:text-2xl font-bold">Core Skills</h3>
            </div>
            <div class="flex flex-wrap gap-2 sm:gap-3">
              <span v-for="tech in techStack.core" :key="tech.name" class="tag-lg text-sm sm:text-base">
                {{ tech.emoji }} {{ tech.name }}
              </span>
            </div>
          </div>
        </div>

        <div class="text-center mt-8">
          <NuxtLink to="/about" class="btn-secondary inline-flex">
            <span>Learn More About Me</span>
            <ArrowRight :size="20" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Projects Preview -->
    <section class="container mx-auto px-4 sm:px-6 py-12 sm:py-20 fade-in">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8 sm:mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">Featured Projects</h2>
          <p class="text-gray-400 text-sm sm:text-base">Check out my recent work</p>
        </div>
        
        <!-- Show first 2 projects -->
        <div class="grid sm:grid-cols-2 gap-6 sm:gap-8">
          <ProjectCard
            v-for="project in projects.slice(0, 2)"
            :key="project.title"
            :title="project.title"
            :description="project.description"
            :technologies="project.technologies"
            :image-color="project.imageColor"
            :icon-type="project.iconType"
            :live-url="project.liveUrl"
          />
        </div>

        <div class="text-center mt-8">
          <NuxtLink to="/projects" class="btn-primary inline-flex">
            <span>View All Projects</span>
            <ArrowRight :size="20" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
/**
 * Home Page
 * Landing page with hero, tech stack preview, and featured projects
 */
import { Code2, Sparkles, Cpu, Rocket, Mail, MapPin, ArrowRight } from 'lucide-vue-next'
import { siteConfig, techStackConfig, projectsConfig } from '~/config/content'
import { useMobile } from '~/composables/useMobile'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

// Config
const config = siteConfig
const techStack = techStackConfig
const projects = projectsConfig

// Composables
const { isMobile } = useMobile()
useScrollAnimation()
</script>

