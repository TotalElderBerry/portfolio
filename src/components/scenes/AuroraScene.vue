<script setup>
import SceneFrame from './SceneFrame.vue'
import ProgrammerCharacter from '../characters/ProgrammerCharacter.vue'
import RobotBuddy from '../characters/RobotBuddy.vue'
</script>

<template>
  <SceneFrame v-slot="{ animated }">
    <g transform="translate(4 66)"><ProgrammerCharacter pose="reading" :animated="animated" /></g>
    <g transform="translate(160 56)"><RobotBuddy mood="handoff" :animated="animated" /></g>
    <g transform="translate(160 150)">
    <g class="scn-card" data-part="suggested-card">
      <rect class="chr-s" x="0" y="0" width="80" height="44" rx="8" fill="#fff" />
      <text class="chr-accent" x="10" y="17" font-size="10" font-weight="600" font-family="system-ui, sans-serif">&#10022; Suggested</text>
      <rect x="10" y="25" width="56" height="3" rx="1.5" fill="#a8c3e0" />
      <rect x="10" y="32" width="38" height="3" rx="1.5" fill="#a8c3e0" />
    </g>
    </g>
  </SceneFrame>
</template>
