/**
 * Mobile Detection Composable
 * Detects if user is on mobile device
 */
import { ref, onMounted } from 'vue'

export function useMobile() {
  const isMobile = ref(false)

  onMounted(() => {
    const checkMobile = () => {
      isMobile.value = window.innerWidth < 640
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
  })

  return { isMobile }
}
