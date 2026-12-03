<script setup>
import SceneFrame from './SceneFrame.vue'
import ProgrammerCharacter from '../characters/ProgrammerCharacter.vue'
import RobotBuddy from '../characters/RobotBuddy.vue'
</script>

<template>
  <SceneFrame v-slot="{ animated }">
    <g transform="translate(4 66)"><ProgrammerCharacter pose="headset" :animated="animated" /></g>
    <g transform="translate(164 110)"><RobotBuddy mood="talk" :animated="animated" /></g>
    <!-- "AI teacher" bubble -->
    <g transform="translate(150 12)" data-part="teacher-bubble">
      <rect class="chr-s" x="0" y="0" width="92" height="52" rx="10" fill="#fff" />
      <path class="chr-s" d="M30 52 l8 12 l8 -12" fill="#fff" />
      <text x="46" y="16" text-anchor="middle" font-size="10" font-weight="600" fill="#242930" font-family="system-ui, sans-serif">AI teacher</text>
      <rect
        v-for="i in 7"
        :key="i"
        class="scn-bar"
        :style="{ '--i': i - 1 }"
        data-part="wave-bar"
        :x="14 + (i - 1) * 11"
        y="24"
        width="5"
        height="20"
        rx="2.5"
        fill="#526b82"
      />
    </g>
  </SceneFrame>
</template>
