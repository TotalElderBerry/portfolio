import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useInView(target, { once = false, rootMargin = '0px 0px -10% 0px' } = {}) {
  const hasObserver = typeof window !== 'undefined' && 'IntersectionObserver' in window
  const inView = ref(!hasObserver)
  let observer = null

  onMounted(() => {
    if (!hasObserver || !target.value) return
    observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            inView.value = true
            if (once) observer.disconnect()
          } else if (!once) {
            inView.value = false
          }
        }
      },
      { rootMargin },
    )
    observer.observe(target.value)
  })

  onBeforeUnmount(() => {
    if (observer) observer.disconnect()
    observer = null
  })

  return { inView }
}
