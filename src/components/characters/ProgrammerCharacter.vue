<script setup>
import './characters.css'

defineProps({
  pose: { type: String, default: 'typing' },
  animated: { type: Boolean, default: true },
})
</script>

<template>
  <!-- Local box ~0..140 x 0..180. Place with transform="translate(x y)". -->
  <g :class="['programmer', `programmer--${pose}`, { 'is-static': !animated }]">
    <g transform="translate(-30 -24)">
      <!-- head -->
      <g class="chr-head">
        <circle class="chr-s" cx="100" cy="72" r="26" fill="#e8c4a0" />
        <path class="chr-s" d="M74 66 Q76 40 100 42 Q126 40 126 66 Q118 54 100 54 Q82 54 74 66Z" fill="#37322d" />
        <template v-if="pose === 'headset'">
          <g data-part="headset">
            <path class="chr-s" d="M72 70 Q70 38 100 36 Q130 38 128 70" fill="none" stroke="#526b82" stroke-width="3.5" />
            <rect class="chr-s" x="67" y="64" width="9" height="15" rx="4" fill="#526b82" />
            <rect class="chr-s" x="124" y="64" width="9" height="15" rx="4" fill="#526b82" />
            <path class="chr-s" d="M72 79 Q76 94 92 92" fill="none" />
          </g>
          <rect class="chr-eye" x="91" y="70" width="3" height="7" rx="1.5" fill="#242930" />
          <rect class="chr-eye" x="106" y="70" width="3" height="7" rx="1.5" fill="#242930" />
          <ellipse class="chr-mouth" cx="100" cy="87" rx="4" ry="3" fill="#242930" />
        </template>
        <template v-else-if="pose === 'reading'">
          <rect class="chr-eye chr-eye--read" x="91" y="74" width="3" height="6" rx="1.5" fill="#242930" />
          <rect class="chr-eye chr-eye--read" x="106" y="74" width="3" height="6" rx="1.5" fill="#242930" />
          <path class="chr-s" d="M96 88 h8" fill="none" />
        </template>
        <template v-else>
          <rect class="chr-eye" x="91" y="70" width="3" height="7" rx="1.5" fill="#242930" />
          <rect class="chr-eye" x="106" y="70" width="3" height="7" rx="1.5" fill="#242930" />
          <path class="chr-s" d="M95 85 Q100 88 105 85" fill="none" />
        </template>
      </g>

      <!-- hoodie -->
      <path class="chr-s" d="M64 168 Q64 112 100 108 Q136 112 136 168Z" fill="#526b82" />

      <!-- reading: two report sheets -->
      <template v-if="pose === 'reading'">
        <rect data-part="report" class="chr-s" x="66" y="112" width="34" height="44" rx="2" fill="#fff" transform="rotate(-6 83 134)" />
        <rect data-part="report" class="chr-s" x="100" y="112" width="34" height="44" rx="2" fill="#fff" transform="rotate(6 117 134)" />
        <rect x="72" y="122" width="22" height="2.5" fill="#d9e0e7" transform="rotate(-6 83 134)" />
        <rect x="72" y="130" width="18" height="2.5" fill="#d9e0e7" transform="rotate(-6 83 134)" />
        <rect x="106" y="122" width="22" height="2.5" fill="#d9e0e7" transform="rotate(6 117 134)" />
        <rect x="106" y="130" width="16" height="2.5" fill="#d9e0e7" transform="rotate(6 117 134)" />
        <circle class="chr-s" cx="68" cy="146" r="6" fill="#e8c4a0" />
        <circle class="chr-s" cx="132" cy="146" r="6" fill="#e8c4a0" />
      </template>

      <!-- laptop (typing, headset, wave) -->
      <template v-else>
        <path class="chr-s" d="M56 148 L70 116 L130 116 L144 148Z" fill="#596674" />
        <template v-if="pose === 'headset'">
          <circle class="chr-s" cx="100" cy="132" r="7" fill="#e8c48a" />
        </template>
        <template v-else>
          <rect class="chr-codeline" x="80" y="124" width="26" height="3" rx="1.5" fill="#9fd0a8" />
          <rect class="chr-codeline chr-d2" x="80" y="132" width="36" height="3" rx="1.5" fill="#a8c3e0" />
          <rect class="chr-codeline chr-d3" x="84" y="140" width="18" height="3" rx="1.5" fill="#e8c48a" />
        </template>
        <circle class="chr-s chr-hand-l" cx="76" cy="150" r="6" fill="#e8c4a0" />
        <g v-if="pose === 'wave'" class="chr-wave-arm" data-part="wave-arm">
          <path class="chr-s" d="M128 140 L142 104" fill="none" stroke-width="7" stroke="#526b82" />
          <circle class="chr-s" cx="142" cy="100" r="6" fill="#e8c4a0" />
        </g>
        <circle v-else class="chr-s chr-hand-r" cx="124" cy="150" r="6" fill="#e8c4a0" />
      </template>

      <!-- desk line -->
      <path class="chr-s" d="M30 158 h140" fill="none" />
    </g>
  </g>
</template>
