<script setup>
import { computed, nextTick, ref } from 'vue'
import { chatChips, chatScript, featuredCard, hero, profile } from '../../content.js'
import { useChat } from '../../composables/useChat'
import { usePointerTrack } from '../../composables/usePointerTrack'
import { usePrefersReducedMotion } from '../../composables/usePrefersReducedMotion'
import RobotAvatar from '../characters/RobotAvatar.vue'
import PromptBar from './PromptBar.vue'

const root = ref(null)
const stage = ref(null)
const reduced = usePrefersReducedMotion()
const { look } = usePointerTrack(root)
const chat = useChat(chatScript, { reduced })
const { view, messages, busy, remaining, botState, lastAnswer, startOver } = chat

const liveText = computed(() => {
  if (!lastAnswer.value) return ''
  const last = [...messages.value].reverse().find((m) => m.from === 'bot')
  const labels = (last?.links ?? []).map((l) => l.label)
  return labels.length ? `${lastAnswer.value} Links: ${labels.join(', ')}.` : lastAnswer.value
})

const question = (id) => chatScript.find((item) => item.id === id)?.question ?? ''

const HIGHLIGHT = '3 years'
const subtitle = computed(() => {
  const at = hero.subtitle.indexOf(HIGHLIGHT)
  if (at < 0) return { before: hero.subtitle, mark: '', after: '' }
  return {
    before: hero.subtitle.slice(0, at),
    mark: HIGHLIGHT,
    after: hero.subtitle.slice(at + HIGHLIGHT.length),
  }
})


// Glyphs carry U+FE0E so they render as text, never as emoji.
const chipIcons = {
  stack: { glyph: '⌘', tone: 'chip__icon--blue' },
  build: { glyph: '▶︎', tone: 'chip__icon--green' },
  cv: { glyph: '⇩', tone: 'chip__icon--amber' },
  hire: { glyph: '✉︎', tone: 'chip__icon--teal' },
}

const lastMessage = computed(() => messages.value[messages.value.length - 1])
const followUps = computed(() => {
  const last = lastMessage.value
  if (!last || last.from !== 'bot' || !last.done) return []
  return remaining.value.slice(0, 3)
})

const isExternal = (href) => /^https?:/.test(href)

// Asking inside the conversation removes the clicked follow-up; keep focus in the conversation.
function ask(id) {
  chat.ask(id)
  nextTick(() => {
    if (view.value !== 'chat' || document.activeElement !== document.body) return
    stage.value?.querySelector('.convo')?.focus({ preventScroll: true })
  })
}

function onPrompt(id) {
  if (id == null) startOver()
  else ask(id)
}

// When the swap removes the focused control, put focus somewhere sensible
// inside the stage instead of letting it fall back to <body>.
function restoreFocus() {
  nextTick(() => {
    const active = document.activeElement
    if (active && active !== document.body && document.contains(active)) return
    const target = view.value === 'chat'
      ? stage.value?.querySelector('.convo')
      : stage.value?.querySelector('.card__ask')
    target?.focus({ preventScroll: true })
  })
}
</script>

<template>
  <section id="top" ref="root" class="chat-hero">
    <div class="mx-auto max-w-[1120px] px-5 pb-16 pt-4 text-center sm:px-8 sm:pb-20">
      <RobotAvatar class="chat-hero__robot" :size="96" :state="botState" :look="look" />
      <h1 class="chat-hero__title">{{ hero.greeting }} <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="chat-hero__sub">{{ subtitle.before }}<b v-if="subtitle.mark" class="text-accent">{{ subtitle.mark }}</b>{{ subtitle.after }}</p>

      <div ref="stage" class="stage">
        <Transition name="stage" mode="out-in" @after-enter="restoreFocus">
          <div v-if="view === 'start'" key="start" class="start">
            <div class="cards">
              <div class="card card--dark">
                <button type="button" class="card__ask" :aria-label="`Ask: ${question('who')}`" @click="ask('who')"></button>
                <div class="card__top">
                  <span class="card__name">{{ profile.name }}</span>
                  <span class="card__badges">
                    <span class="badge">{{ profile.title }}</span>
                    <span class="badge badge--soft">{{ profile.status }}</span>
                  </span>
                </div>
                <p class="card__pitch">{{ profile.pitch }}</p>
                <dl class="stats">
                  <div v-for="stat in profile.stats" :key="stat.label">
                    <dt>{{ stat.label }}</dt>
                    <dd>{{ stat.value }}</dd>
                  </div>
                </dl>
              </div>

              <div class="card">
                <button type="button" class="card__ask" :aria-label="`Ask: ${question('built')}`" @click="ask('built')"></button>
                <ul class="card__list">
                  <li v-for="item in featuredCard" :key="item.name">
                    <i aria-hidden="true"></i><span>{{ item.name }}</span><small>{{ item.tag }}</small>
                  </li>
                </ul>
                <div class="card__foot">
                  <span>Featured work</span>
                  <a href="#projects" class="card__link">View all</a>
                </div>
              </div>

              <div class="card">
                <button type="button" class="card__ask" :aria-label="`Ask: ${question('ai')}`" @click="ask('ai')"></button>
                <p class="card__q">{{ question('ai') }}</p>
                <div class="card__foot"><span>Suggested prompt</span></div>
              </div>
            </div>

            <div class="chips">
              <button v-for="chip in chatChips" :key="chip.ask" type="button" class="chip" @click="ask(chip.ask)">
                <span class="chip__icon" :class="chipIcons[chip.ask]?.tone" aria-hidden="true">{{ chipIcons[chip.ask]?.glyph }}</span>
                {{ chip.label }}
              </button>
            </div>
          </div>

          <div v-else key="chat" class="convo" role="region" tabindex="-1" aria-label="Conversation with Brian's assistant">
            <TransitionGroup name="msg" tag="div" class="convo__list">
              <div v-for="m in messages" :key="m.id" class="msg" :class="`msg--${m.from}`">
                <RobotAvatar v-if="m.from === 'bot'" class="msg__avatar is-static" :size="30" />
                <div class="msg__body">
                  <span class="msg__text" :class="{ caret: m.from === 'bot' && !m.done }">{{ m.text }}</span>
                  <span v-if="m.links && m.done" class="msg__links">
                    <a
                      v-for="link in m.links"
                      :key="link.href"
                      :href="link.href"
                      :target="isExternal(link.href) ? '_blank' : undefined"
                      :rel="isExternal(link.href) ? 'noreferrer' : undefined"
                    >{{ link.label }}<template v-if="isExternal(link.href)"> ↗</template></a>
                  </span>
                </div>
              </div>
              <div v-if="botState === 'thinking'" key="thinking" class="msg msg--thinking" aria-hidden="true">
                <RobotAvatar class="msg__avatar is-static" :size="30" />
                <span class="dots"><i></i><i></i><i></i></span>
              </div>
            </TransitionGroup>
            <div v-if="followUps.length" class="follow">
              <button v-for="item in followUps" :key="item.id" type="button" @click="ask(item.id)">{{ item.question }}</button>
            </div>
            <button type="button" class="start-over" @click="startOver">↺ Start over</button>
          </div>
        </Transition>
      </div>

      <p class="sr-only" aria-live="polite">{{ liveText }}</p>

      <PromptBar :questions="remaining" :paused="busy" @ask="onPrompt" />
      <p class="chat-hero__note">Answers are written by Brian. Nothing here is generated live.</p>
    </div>
  </section>
</template>
