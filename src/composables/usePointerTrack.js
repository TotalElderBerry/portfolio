import { onBeforeUnmount, onMounted, ref } from 'vue'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const MAX = 2
const clamp = (n) => Math.max(-MAX, Math.min(MAX, n))

export function usePointerTrack(target) {
  const look = ref({ x: 0, y: 0 })
  // Called before our onMounted so the reduced-motion value is settled first.
  const reduced = usePrefersReducedMotion()
  let el = null

  const onMove = (event) => {
    if (reduced.value || !el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    look.value = { x: clamp(dx * MAX), y: clamp(dy * MAX) }
  }

  onMounted(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    el = target.value
    if (el) el.addEventListener('pointermove', onMove)
  })

  onBeforeUnmount(() => {
    if (el) el.removeEventListener('pointermove', onMove)
    el = null
  })

  return { look }
}
