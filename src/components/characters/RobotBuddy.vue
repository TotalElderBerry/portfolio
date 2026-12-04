<script setup>
import './characters.css'

defineProps({
  mood: { type: String, default: 'idle' },
  animated: { type: Boolean, default: true },
})
</script>

<template>
  <!-- Local box ~0..50 x 0..60. Place with transform="translate(x y)". -->
  <g :class="['buddy', `buddy--${mood}`, { 'is-static': !animated }]">
    <g class="chr-float">
      <g transform="translate(-162 -40)">
        <path class="chr-s" d="M186 58 v-10" fill="none" />
        <circle class="chr-s chr-glow chr-accent-soft" cx="186" cy="45" r="4" />
        <rect class="chr-s chr-robot-body" x="164" y="58" width="44" height="36" rx="10" />
        <rect class="chr-s" x="170" y="64" width="32" height="22" rx="6" fill="#242930" />
        <rect class="chr-robot-eye chr-accent-soft" x="178" y="70" width="4" height="8" rx="2" />
        <rect class="chr-robot-eye chr-accent-soft" x="190" y="70" width="4" height="8" rx="2" />
        <path class="chr-s" d="M176 100 q10 8 20 0" fill="none" opacity=".35" />

        <g v-if="mood === 'wave'" class="chr-robot-arm" data-part="wave-arm">
          <path class="chr-s" d="M208 78 L222 62" fill="none" />
          <circle class="chr-s chr-robot-body" cx="224" cy="59" r="4" />
        </g>

        <g v-if="mood === 'handoff'" class="chr-handoff" data-part="handoff-card">
          <rect class="chr-s" x="210" y="72" width="16" height="20" rx="2" fill="#fff" />
          <rect x="213" y="78" width="10" height="2" fill="#a8c3e0" />
          <rect x="213" y="84" width="8" height="2" fill="#a8c3e0" />
        </g>
      </g>
    </g>

    <!-- empty bubble shape; scenes fill it through the default slot -->
    <g v-if="mood === 'suggest'" class="chr-bubble" data-part="bubble">
      <rect class="chr-s" x="34" y="-22" width="46" height="20" rx="8" fill="#fff" />
      <slot />
    </g>
  </g>
</template>
