<template>
  <div class="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12 sm:mb-16 fade-in-up">
        <h1 class="text-4xl sm:text-5xl font-bold mb-4 sm:mb-6">My Projects</h1>
        <p class="text-lg sm:text-xl text-gray-400">Showcase of my recent work</p>
      </div>

      <!-- Projects Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 fade-in">
        <ProjectCard
          v-for="project in projectsConfig"
          :key="project.title"
          :title="project.title"
          :description="project.description"
          :technologies="project.technologies"
          :image-color="project.imageColor"
          :icon-type="project.iconType"
          :live-url="project.liveUrl"
        />
      </div>

      <!-- CTA -->
      <div class="text-center mt-12 sm:mt-16 fade-in">
        <div class="bento-card inline-block max-w-2xl">
          <h3 class="text-2xl sm:text-3xl font-bold mb-4">Have a project in mind?</h3>
          <p class="text-gray-400 mb-6 text-sm sm:text-base">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <NuxtLink to="/contact" class="btn-primary inline-flex">
            <Mail :size="20" />
            <span>Let's Talk</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Mail } from 'lucide-vue-next'
import { projectsConfig } from '~/config/content'

onMounted(() => {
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
