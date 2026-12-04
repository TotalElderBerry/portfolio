<script setup>
import { computed } from 'vue'
import './characters.css'

const props = defineProps({
  size: { type: Number, default: 96 },
  state: { type: String, default: 'idle' },
  look: { type: Object, default: () => ({ x: 0, y: 0 }) },
})

const clamp = (n) => Math.max(-2, Math.min(2, Number(n) || 0))
const pupilTransform = computed(() => `translate(${clamp(props.look.x)} ${clamp(props.look.y)})`)
</script>

<template>
  <svg
    :class="['robot-avatar', `robot-avatar--${state}`]"
    viewBox="158 34 58 74"
    :width="size"
    :height="size * 74 / 58"
    aria-hidden="true"
    focusable="false"
  >
    <g class="robot-avatar__float">
      <g class="robot-avatar__bounce">
        <path class="chr-s" d="M186 58 v-10" fill="none" />
        <circle class="chr-s chr-accent-soft" cx="186" cy="45" r="4" />
        <rect class="chr-s chr-robot-body" x="164" y="58" width="44" height="36" rx="10" />
        <rect class="chr-s chr-robot-screen" x="170" y="64" width="32" height="22" rx="6" />
        <g data-part="pupil" :transform="pupilTransform">
          <rect class="chr-robot-eye robot-avatar__eye chr-accent-soft" x="178" y="70" width="4" height="8" rx="2" />
        </g>
        <g data-part="pupil" :transform="pupilTransform">
          <rect class="chr-robot-eye robot-avatar__eye chr-accent-soft" x="190" y="70" width="4" height="8" rx="2" />
        </g>
        <path class="chr-s" d="M176 100 q10 8 20 0" fill="none" opacity=".35" />
      </g>
    </g>
  </svg>
</template>
