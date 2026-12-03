<script setup>
import { ref } from 'vue'
import { useInView } from '../../composables/useInView.js'
import { usePrefersReducedMotion } from '../../composables/usePrefersReducedMotion.js'
import '../characters/characters.css'
import './scenes.css'

const root = ref(null)
const reduced = usePrefersReducedMotion()
const { inView } = useInView(root)
</script>

<template>
  <div ref="root" class="scene" :class="{ 'scene--paused': !inView, 'scene--static': reduced }">
    <svg viewBox="0 0 250 220" aria-hidden="true" focusable="false" class="w-full max-w-[240px] h-auto">
      <slot :animated="!reduced" />
    </svg>
  </div>
</template>
