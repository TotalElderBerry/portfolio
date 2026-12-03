<script setup>
import SceneFrame from './SceneFrame.vue'
import ProgrammerCharacter from '../characters/ProgrammerCharacter.vue'
import RobotBuddy from '../characters/RobotBuddy.vue'

defineProps({
  commands: { type: Array, required: true },
})
const colors = ['#9fd0a8', '#a8c3e0', '#e8c48a']
const suggestion = (cmd) => `${cmd.split(':').pop()}?`
</script>

<template>
  <SceneFrame v-slot="{ animated }">
    <!-- terminal -->
    <g transform="translate(6 6)">
      <rect class="chr-s" x="0" y="0" width="150" height="62" rx="6" fill="#242930" />
      <circle cx="9" cy="8" r="2" fill="#e8c48a" />
      <circle cx="16" cy="8" r="2" fill="#9fd0a8" />
      <circle cx="23" cy="8" r="2" fill="#a8c3e0" />
      <text
        v-for="(cmd, i) in commands"
        :key="cmd"
        data-part="command"
        class="scn-cmd"
        :style="{ '--i': i }"
        x="9"
        :y="26 + i * 14"
        font-size="9"
        font-family="ui-monospace, Menlo, monospace"
        :fill="colors[i % colors.length]"
      >{{ cmd }}</text>
    </g>
    <g transform="translate(4 78)"><ProgrammerCharacter pose="typing" :animated="animated" /></g>
    <g transform="translate(164 96)" class="scn-wf">
      <RobotBuddy mood="suggest" :animated="animated">
        <text
          v-for="(cmd, i) in commands"
          :key="cmd"
          data-part="suggestion"
          :class="['scn-sug', { 'scn-sug--last': i === commands.length - 1 }]"
          :style="{ '--i': i }"
          x="57"
          y="-8"
          text-anchor="middle"
          font-size="9"
          fill="#526b82"
          font-family="system-ui, sans-serif"
        >&#10022; {{ suggestion(cmd) }}</text>
      </RobotBuddy>
    </g>
  </SceneFrame>
</template>
