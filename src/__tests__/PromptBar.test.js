import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import PromptBar from '../components/chat/PromptBar.vue'

const questions = [
  { id: 'a', question: 'Who is Brian?' },
  { id: 'b', question: "What's your stack?" },
]
const originalMM = window.matchMedia

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  if (originalMM === undefined) delete window.matchMedia
  else window.matchMedia = originalMM
})

const text = (w) => w.find('.prompt-bar__text').text()

describe('PromptBar', () => {
  it('has no text input', () => {
    const w = mount(PromptBar, { props: { questions } })
    expect(w.find('input, textarea, [contenteditable]').exists()).toBe(false)
    expect(w.element.tagName).toBe('BUTTON')
    expect(w.attributes('type')).toBe('button')
  })

  it('auto-types the first question', async () => {
    const w = mount(PromptBar, { props: { questions } })
    await vi.advanceTimersByTimeAsync(45 * questions[0].question.length)
    expect(text(w)).toBe(questions[0].question)
  })

  it('click asks the question currently shown', async () => {
    const w = mount(PromptBar, { props: { questions } })
    await vi.advanceTimersByTimeAsync(45 * questions[0].question.length)
    expect(w.attributes('aria-label')).toBe(`Ask: ${questions[0].question}`)
    await w.trigger('click')
    expect(w.emitted('ask')).toEqual([[questions[0].id]])
  })

  it('moves to the next question after the hold', async () => {
    const w = mount(PromptBar, { props: { questions } })
    const [a, b] = questions.map((q) => q.question.length)
    await vi.advanceTimersByTimeAsync(45 * a + 1600 + 60 * a + 45 * b + 200)
    expect(text(w)).toBe(questions[1].question)
  })

  it('restarts from the first question when questions change', async () => {
    const w = mount(PromptBar, { props: { questions } })
    await vi.advanceTimersByTimeAsync(2000)
    await w.setProps({ questions: [questions[1], { id: 'c', question: 'Hire Brian?' }] })
    await vi.advanceTimersByTimeAsync(45 * questions[1].question.length)
    expect(text(w)).toBe(questions[1].question)
  })

  it('does not type while paused', async () => {
    const w = mount(PromptBar, { props: { questions, paused: true } })
    await vi.advanceTimersByTimeAsync(2000)
    expect(text(w)).toBe(questions[0].question)
  })

  it('clears timers on unmount', async () => {
    const w = mount(PromptBar, { props: { questions } })
    await vi.advanceTimersByTimeAsync(100)
    w.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('offers start over once every question is asked', async () => {
    const w = mount(PromptBar, { props: { questions: [] } })
    expect(text(w)).toBe("That's everything — start over?")
    expect(w.attributes('aria-label')).toBe('Start over')
    await w.trigger('click')
    expect(w.emitted('ask')).toEqual([[null]])
  })

  it('paused shows the question statically and click emits nothing', async () => {
    const w = mount(PromptBar, { props: { questions, paused: true } })
    await vi.advanceTimersByTimeAsync(2000)
    expect(text(w)).toBe(questions[0].question)
    expect(w.attributes('aria-disabled')).toBe('true')
    await w.trigger('click')
    expect(w.emitted('ask')).toBeUndefined()
  })

  it('does not offer start over while paused with an empty list', async () => {
    const w = mount(PromptBar, { props: { questions: [], paused: true } })
    expect(text(w)).toBe('')
    expect(w.attributes('aria-disabled')).toBe('true')
    await w.trigger('click')
    expect(w.emitted('ask')).toBeUndefined()
  })

  it('reduced motion shows the first question without typing', async () => {
    window.matchMedia = vi.fn(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    const w = mount(PromptBar, { props: { questions } })
    await vi.advanceTimersByTimeAsync(0)
    expect(text(w)).toBe(questions[0].question)
    expect(vi.getTimerCount()).toBe(0)
  })
})
