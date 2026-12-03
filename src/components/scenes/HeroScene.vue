<script setup>
import SceneFrame from './SceneFrame.vue'
import ProgrammerCharacter from '../characters/ProgrammerCharacter.vue'
import RobotBuddy from '../characters/RobotBuddy.vue'
</script>

<template>
  <SceneFrame v-slot="{ animated }">
    <g transform="translate(4 66)"><ProgrammerCharacter pose="wave" :animated="animated" /></g>
    <g transform="translate(164 96)"><RobotBuddy mood="wave" :animated="animated" /></g>
  </SceneFrame>
</template>
