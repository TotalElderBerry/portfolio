<script setup>
import { onMounted, ref } from 'vue'
import { useInView } from '../composables/useInView.js'
import { usePrefersReducedMotion } from '../composables/usePrefersReducedMotion.js'

defineProps({
  as: { type: String, default: 'div' },
  delay: { type: Number, default: 0 },
})

const el = ref(null)
// Must be called before Reveal's own onMounted so its value is correct when arming.
const reduced = usePrefersReducedMotion()
const { inView } = useInView(el, { once: true })
const armed = ref(false)

onMounted(() => {
  armed.value = !reduced.value
})
</script>

<template>
  <component
    :is="as"
    ref="el"
    class="reveal"
    :class="{ 'reveal--armed': armed, 'reveal--shown': inView }"
    :style="delay ? { transitionDelay: `${delay}ms` } : undefined"
  >
    <slot />
  </component>
</template>
