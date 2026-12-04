<script setup>
import SceneFrame from './SceneFrame.vue'
import ProgrammerCharacter from '../characters/ProgrammerCharacter.vue'
import RobotBuddy from '../characters/RobotBuddy.vue'

const bars = [
  { x: 10, h: 12 },
  { x: 24, h: 20 },
  { x: 38, h: 28 },
]
</script>

<template>
  <SceneFrame v-slot="{ animated }">
    <g transform="translate(4 66)"><ProgrammerCharacter pose="typing" :animated="animated" /></g>
    <g transform="translate(164 56)"><RobotBuddy mood="talk" :animated="animated" /></g>
    <g transform="translate(152 136)">
      <g class="scn-card" data-part="insight-card">
        <rect class="chr-s" x="0" y="0" width="90" height="70" rx="8" fill="#fff" />
        <text class="chr-accent" x="10" y="17" font-size="10" font-weight="600" font-family="system-ui, sans-serif">&#10022; Insight</text>
        <rect
          v-for="(bar, i) in bars"
          :key="bar.x"
          data-part="insight-bar"
          :x="bar.x"
          :y="58 - bar.h"
          width="9"
          :height="bar.h"
          rx="2"
          :class="['scn-grow', i === 2 ? 'chr-accent' : '']"
          :fill="i === 2 ? undefined : ['#a8c3e0', '#9fd0a8'][i]"
          :style="{ '--i': i }"
        />
        <path d="M56 46 l8 -8 l6 5 l10 -12" fill="none" stroke="#e8c48a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      </g>
    </g>
  </SceneFrame>
</template>
