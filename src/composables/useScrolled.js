import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useScrolled(threshold = 24) {
  const scrolled = ref(false)
  const update = () => {
    scrolled.value = window.scrollY > threshold
  }

  onMounted(() => {
    if (typeof window === 'undefined') return
    update()
    window.addEventListener('scroll', update, { passive: true })
  })

  onBeforeUnmount(() => {
    if (typeof window !== 'undefined') window.removeEventListener('scroll', update)
  })

  return scrolled
}
