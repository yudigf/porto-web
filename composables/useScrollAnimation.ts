/**
 * Scroll Animation Composable
 * Reusable logic for fade-in animations on scroll
 */
import { onMounted } from 'vue'

export function useScrollAnimation() {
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

    // Observe all elements with fade-in classes
    document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
      observer.observe(el)
    })

    // Cleanup on unmount is handled automatically by Vue
  })
}
