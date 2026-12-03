<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'hero' },
})

// Positions in % of the section; tone picks a palette colour.
const SPARKS = {
  hero: [
    { left: 54, top: 16, size: 22, tone: 'amber', delay: 0 },
    { left: 90, top: 28, size: 20, tone: 'mint', delay: -3 },
    { left: 66, top: 82, size: 17, tone: 'blue', delay: -6 },
    { left: 6, top: 84, size: 17, tone: 'amber', delay: -2 },
    { left: 38, top: 8, size: 15, tone: 'blue', delay: -4.5 },
  ],
  section: [
    { left: 92, top: 14, size: 18, tone: 'amber', delay: -1 },
    { left: 80, top: 34, size: 15, tone: 'mint', delay: -5 },
  ],
}

const sparks = computed(() => SPARKS[props.variant] ?? SPARKS.hero)
</script>

<template>
  <div class="bg-decor" :class="`bg-decor--${variant}`" aria-hidden="true">
    <span
      v-for="(s, i) in sparks"
      :key="i"
      class="bg-decor__spark"
      :class="`bg-decor__spark--${s.tone}`"
      :style="{ left: `${s.left}%`, top: `${s.top}%`, fontSize: `${s.size}px`, animationDelay: `${s.delay}s` }"
    >&#10022;</span>
  </div>
</template>
