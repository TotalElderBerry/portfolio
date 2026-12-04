import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, ref } from 'vue'
import { useChat } from '../composables/useChat.js'

const script = [
  { id: 'a', question: 'Who are you?', answer: 'one two three four', links: [{ label: 'CV', href: '/cv.pdf' }] },
  { id: 'b', question: 'What now?', answer: 'five six' },
]
const THINK = 600
const WORD = 55

function setup(reduced = false) {
  const scope = effectScope()
  const chat = scope.run(() => useChat(script, { reduced: ref(reduced) }))
  return { scope, chat }
}

describe('useChat', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('ask() switches to chat view and adds the question', () => {
    const { chat } = setup()
    expect(chat.view.value).toBe('start')
    chat.ask('a')
    expect(chat.view.value).toBe('chat')
    expect(chat.messages.value[0]).toMatchObject({ from: 'me', text: 'Who are you?', done: true })
    expect(chat.botState.value).toBe('thinking')
    expect(chat.busy.value).toBe(true)
  })

  it('types the answer word by word, then marks it done', () => {
    const { chat } = setup()
    chat.ask('a')
    vi.advanceTimersByTime(THINK)
    expect(chat.botState.value).toBe('answering')
    vi.advanceTimersByTime(WORD)
    const bot = chat.messages.value[1]
    expect(bot.from).toBe('bot')
    expect(bot.text.length).toBeGreaterThan(0)
    expect(bot.text.length).toBeLessThan('one two three four'.length)
    expect(bot.done).toBe(false)
    vi.advanceTimersByTime(WORD * 10)
    expect(chat.messages.value[1].text).toBe('one two three four')
    expect(chat.messages.value[1].done).toBe(true)
    expect(chat.messages.value[1].links).toEqual([{ label: 'CV', href: '/cv.pdf' }])
    expect(chat.botState.value).toBe('done')
    expect(chat.busy.value).toBe(false)
    expect(chat.lastAnswer.value).toBe('one two three four')
  })

  it('ignores ask() while an answer is typing', () => {
    const { chat } = setup()
    chat.ask('a')
    chat.ask('b')
    chat.ask('b')
    expect(chat.messages.value).toHaveLength(1)
    vi.advanceTimersByTime(THINK + WORD * 3)
    chat.ask('b')
    expect(chat.messages.value).toHaveLength(2)
  })

  it('ignores unknown ids', () => {
    const { chat } = setup()
    chat.ask('nope')
    expect(chat.view.value).toBe('start')
    expect(chat.messages.value).toHaveLength(0)
  })

  it('never asks the same question twice', () => {
    const { chat } = setup()
    chat.ask('a')
    vi.runAllTimers()
    expect(chat.remaining.value.map((i) => i.id)).toEqual(['b'])
    const count = chat.messages.value.length
    chat.ask('a')
    expect(chat.messages.value).toHaveLength(count)
    expect(chat.busy.value).toBe(false)
  })

  it('reduced motion shows the full answer immediately', () => {
    const { chat } = setup(true)
    chat.ask('a')
    expect(chat.messages.value[1]).toMatchObject({ from: 'bot', text: 'one two three four', done: true })
    expect(chat.lastAnswer.value).toBe('one two three four')
    expect(chat.botState.value).toBe('done')
    expect(chat.busy.value).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('startOver() cancels an in-flight answer', () => {
    const { chat } = setup()
    chat.ask('a')
    vi.advanceTimersByTime(THINK + WORD * 2)
    chat.startOver()
    vi.runAllTimers()
    expect(chat.messages.value).toEqual([])
    expect(chat.view.value).toBe('start')
    expect(chat.busy.value).toBe(false)
    expect(chat.botState.value).toBe('idle')
    expect(chat.remaining.value).toHaveLength(2)
    expect(chat.lastAnswer.value).toBe('')
  })

  it('cleans up timers on unmount', () => {
    const { scope, chat } = setup()
    chat.ask('a')
    vi.advanceTimersByTime(THINK + WORD)
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    scope.stop()
    expect(vi.getTimerCount()).toBe(0)
  })
})
