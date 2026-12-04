<script setup>
import { ref } from 'vue'
import { useInView } from '../../composables/useInView.js'
import { usePrefersReducedMotion } from '../../composables/usePrefersReducedMotion.js'
import '../characters/characters.css'
import './scenes.css'

const props = defineProps({ size: { type: Number, default: 240 } })
// Literal class strings so Tailwind generates them.
const SIZE_CLASS = { 240: 'max-w-[240px]', 320: 'max-w-[320px]' }

const root = ref(null)
const reduced = usePrefersReducedMotion()
const { inView } = useInView(root)
</script>

<template>
  <div ref="root" class="scene" :class="{ 'scene--paused': !inView, 'scene--static': reduced }">
    <svg viewBox="0 0 250 220" aria-hidden="true" focusable="false" :class="['w-full h-auto', SIZE_CLASS[props.size] ?? SIZE_CLASS[240]]">
      <slot :animated="!reduced" />
    </svg>
  </div>
</template>
