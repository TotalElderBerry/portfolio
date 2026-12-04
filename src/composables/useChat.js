import { computed, onScopeDispose, ref } from 'vue'

export function useChat(script, { reduced, wordMs = 55, thinkMs = 600 } = {}) {
  const view = ref('start')
  const messages = ref([])
  const busy = ref(false)
  const botState = ref('idle')
  const lastAnswer = ref('')
  const askedIds = ref([])

  let nextId = 1
  let timer = null

  const remaining = computed(() => script.filter((item) => !askedIds.value.includes(item.id)))

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer)
      timer = null
    }
  }

  function finish(index, text) {
    messages.value[index].done = true
    botState.value = 'done'
    busy.value = false
    lastAnswer.value = text
  }

  function typeAnswer(item) {
    const words = item.answer.split(/\s+/).filter(Boolean)
    const message = { id: nextId++, from: 'bot', text: '', done: false }
    if (item.links) message.links = item.links
    messages.value.push(message)
    const index = messages.value.length - 1
    botState.value = 'answering'
    let count = 0
    const step = () => {
      count += 1
      messages.value[index].text = words.slice(0, count).join(' ')
      if (count >= words.length) {
        timer = null
        finish(index, item.answer)
      } else {
        timer = setTimeout(step, wordMs)
      }
    }
    timer = setTimeout(step, wordMs)
  }

  function ask(id) {
    if (busy.value) return
    const item = script.find((entry) => entry.id === id)
    if (!item || askedIds.value.includes(id)) return

    askedIds.value.push(id)
    view.value = 'chat'
    busy.value = true
    messages.value.push({ id: nextId++, from: 'me', text: item.question, done: true })

    if (reduced?.value) {
      const message = { id: nextId++, from: 'bot', text: item.answer, done: false }
      if (item.links) message.links = item.links
      messages.value.push(message)
      finish(messages.value.length - 1, item.answer)
      return
    }

    botState.value = 'thinking'
    timer = setTimeout(() => {
      timer = null
      typeAnswer(item)
    }, thinkMs)
  }

  function startOver() {
    clearTimer()
    messages.value = []
    askedIds.value = []
    view.value = 'start'
    busy.value = false
    botState.value = 'idle'
    lastAnswer.value = ''
  }

  onScopeDispose(clearTimer)

  return { view, messages, busy, remaining, botState, lastAnswer, ask, startOver }
}
