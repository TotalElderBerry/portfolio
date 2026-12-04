<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { usePrefersReducedMotion } from '../../composables/usePrefersReducedMotion'
import { useInView } from '../../composables/useInView'

const props = defineProps({
  questions: { type: Array, default: () => [] },
  paused: { type: Boolean, default: false },
})
const emit = defineEmits(['ask'])

const TYPE_MS = 45
const ERASE_MS = 22
const HOLD_MS = 1600
const EMPTY_TEXT = "That's everything — start over?"

const root = ref(null)
const reduced = usePrefersReducedMotion()
const { inView } = useInView(root)

const index = ref(0)
const typed = ref('')
let phase = 'type'
let timer = null

const current = computed(() => props.questions[index.value] ?? null)
const isEmpty = computed(() => props.questions.length === 0)
const canStartOver = computed(() => isEmpty.value && !props.paused)
const shownText = computed(() => {
  if (isEmpty.value) return props.paused ? '' : EMPTY_TEXT
  if (props.paused && !reduced.value) return current.value?.question ?? ''
  return typed.value
})
const label = computed(() => {
  if (current.value) return `Ask: ${current.value.question}`
  return canStartOver.value ? 'Start over' : 'Assistant is answering'
})

function clear() {
  if (timer !== null) clearTimeout(timer)
  timer = null
}

function later(ms) {
  timer = setTimeout(step, ms)
}

function step() {
  timer = null
  const full = current.value?.question
  if (full == null) return
  if (phase === 'type') {
    typed.value = full.slice(0, typed.value.length + 1)
    if (typed.value.length >= full.length) {
      phase = 'erase'
      later(HOLD_MS)
    } else later(TYPE_MS)
  } else if (typed.value.length > 0) {
    typed.value = typed.value.slice(0, -1)
    later(ERASE_MS)
  } else {
    index.value = (index.value + 1) % props.questions.length
    phase = 'type'
    later(TYPE_MS)
  }
}

// (Re)start or continue the cycle depending on the current conditions.
function sync() {
  clear()
  if (isEmpty.value) return
  if (reduced.value) {
    index.value = 0
    typed.value = props.questions[0].question
    return
  }
  if (props.paused || !inView.value) return
  later(TYPE_MS)
}

watch(
  () => props.questions.map((q) => q.id).join('|'),
  () => {
    index.value = 0
    typed.value = ''
    phase = 'type'
    sync()
  },
)
watch([reduced, () => props.paused, inView], () => {
  if (reduced.value) phase = 'type'
  sync()
}, { immediate: true, flush: 'post' })

onBeforeUnmount(clear)

function ask() {
  if (props.paused) return
  emit('ask', current.value ? current.value.id : null)
}
</script>

<template>
  <button ref="root" type="button" class="prompt-bar" :aria-label="label" :aria-disabled="paused ? 'true' : undefined" @click="ask">
    <span class="prompt-bar__text" aria-hidden="true">{{ shownText }}</span>
    <span class="prompt-bar__row">
      <span class="prompt-bar__pill">Brian's assistant</span>
      <span class="prompt-bar__send">↑ Send</span>
    </span>
  </button>
</template>

<style scoped>
.prompt-bar {
  display: block;
  width: 100%;
  max-width: 1040px;
  margin: 26px auto 0;
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 22px;
  padding: 16px 18px 12px;
  text-align: left;
  font: inherit;
  color: var(--ink);
  cursor: pointer;
  box-shadow: 0 10px 30px rgb(15 27 45 / 0.06);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.prompt-bar:hover {
  border-color: var(--accent);
}
.prompt-bar:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.prompt-bar__text {
  display: block;
  min-height: 1.6em;
  font-size: 17px;
  line-height: 1.6;
  color: var(--ink);
}
.prompt-bar__text::after {
  content: '';
  display: inline-block;
  width: 2px;
  height: 1.1em;
  margin-left: 2px;
  vertical-align: text-bottom;
  background: var(--accent);
  animation: prompt-caret 1s steps(1) infinite;
}
.prompt-bar__row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}
.prompt-bar__pill {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 14px;
  background: #fff;
}
.prompt-bar__send {
  margin-left: auto;
  background: var(--ink);
  color: #fff;
  border-radius: 999px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;
}
.prompt-bar:hover .prompt-bar__send {
  background: var(--accent);
}
@keyframes prompt-caret {
  50% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .prompt-bar__text::after { animation: none; }
}
</style>
