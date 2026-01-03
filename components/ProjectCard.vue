<template>
  <component
    :is="liveUrl ? 'a' : 'div'"
    :href="liveUrl"
    :target="liveUrl ? '_blank' : undefined"
    :rel="liveUrl ? 'noopener noreferrer' : undefined"
    class="bento-card group cursor-pointer block"
  >
    <div class="mb-4 h-48 rounded-xl overflow-hidden">
      <div 
        class="w-full h-full transition-transform duration-300 group-hover:scale-105"
        :style="{ backgroundColor: imageColor }"
      >
        <div class="w-full h-full flex items-center justify-center">
          <component 
            :is="icon" 
            :size="64" 
            class="text-white/20"
          />
        </div>
      </div>
    </div>
    
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-xl font-bold text-white">{{ title }}</h3>
        <ExternalLink v-if="liveUrl" :size="16" class="text-gray-400 group-hover:text-white transition-colors" />
      </div>
      <p class="text-gray-400 text-sm leading-relaxed">{{ description }}</p>
      
      <div class="flex flex-wrap gap-2 pt-2">
        <span 
          v-for="tech in technologies" 
          :key="tech" 
          class="tag text-xs"
        >
          {{ tech }}
        </span>
      </div>
    </div>
  </component>
</template>

<script setup lang="ts">
import { ShoppingCart, Package, ExternalLink } from 'lucide-vue-next'

interface Props {
  title: string
  description: string
  technologies: string[]
  imageColor: string
  iconType?: 'cart' | 'package'
  liveUrl?: string
}

const props = withDefaults(defineProps<Props>(), {
  iconType: 'cart',
  liveUrl: undefined
})

const icon = computed(() => {
  return props.iconType === 'cart' ? ShoppingCart : Package
})
</script>
