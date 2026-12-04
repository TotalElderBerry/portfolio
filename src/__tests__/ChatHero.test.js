import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import ChatHero from '../components/chat/ChatHero.vue'
import { chatScript } from '../content.js'

const originalIO = window.IntersectionObserver
const originalMM = window.matchMedia
const q = (id) => chatScript.find((item) => item.id === id)
const words = (id) => q(id).answer.split(/\s+/).filter(Boolean).length
const fullTime = (id) => 600 + 55 * words(id) + 50

let wrapper

beforeEach(() => {
  vi.useFakeTimers()
  delete window.IntersectionObserver
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = null
  vi.useRealTimers()
  if (originalIO) window.IntersectionObserver = originalIO
  if (originalMM === undefined) delete window.matchMedia
  else window.matchMedia = originalMM
})

const meTexts = () => wrapper.findAll('.msg--me').map((m) => m.text())
const startOverBtn = () => wrapper.findAll('button').find((b) => b.text().includes('Start over'))

describe('ChatHero', () => {
  it('renders as section#top', () => {
    wrapper = mount(ChatHero)
    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.attributes('id')).toBe('top')
  })

  it('has no way to type', () => {
    wrapper = mount(ChatHero)
    expect(wrapper.find('input, textarea, [contenteditable]').exists()).toBe(false)
  })

  it('each card asks its question', async () => {
    wrapper = mount(ChatHero)
    const ids = ['who', 'built', 'ai']
    for (let i = 0; i < ids.length; i++) {
      await wrapper.findAll('button.card__ask')[i].trigger('click')
      expect(meTexts()).toEqual([q(ids[i]).question])
      await startOverBtn().trigger('click')
      expect(wrapper.findAll('button.card__ask')).toHaveLength(3)
    }
  })

  it('chips ask their mapped questions', async () => {
    wrapper = mount(ChatHero)
    const chip = wrapper.findAll('button.chip').find((b) => b.text().includes('My stack'))
    await chip.trigger('click')
    expect(meTexts()).toEqual([q('stack').question])
  })

  it('View all is a link, not a nested button', () => {
    wrapper = mount(ChatHero)
    const link = wrapper.find('a.card__link[href="#projects"]')
    expect(link.exists()).toBe(true)
    expect(link.text()).toBe('View all')
    expect(link.element.closest('button')).toBeNull()
  })

  it('featured work card shows the spec lines', () => {
    wrapper = mount(ChatHero)
    const lines = wrapper.findAll('.card__list li').map((li) => [li.find('span').text(), li.find('small').text()])
    expect(lines).toEqual([
      ['NativeCamp AI teachers', 'Voice AI'],
      ['Aurora', 'Council planning'],
      ['SKLoud', 'AI insights'],
    ])
  })

  it('conversation is a labelled region', async () => {
    wrapper = mount(ChatHero)
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    const convo = wrapper.get('.convo')
    expect(convo.attributes('role')).toBe('region')
    expect(convo.attributes('aria-label')).toBeTruthy()
  })

  it('a follow-up click keeps focus in the conversation', async () => {
    wrapper = mount(ChatHero, { attachTo: document.body })
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    await vi.advanceTimersByTimeAsync(fullTime('who'))
    const btn = wrapper.findAll('.follow button')[0]
    btn.element.focus()
    await btn.trigger('click')
    await nextTick()
    expect(document.activeElement).toBe(wrapper.get('.convo').element)
  })

  it('prompt bar starts over once every question is asked', async () => {
    wrapper = mount(ChatHero)
    for (const item of chatScript) {
      await wrapper.get('button.prompt-bar').trigger('click')
      await vi.advanceTimersByTimeAsync(fullTime(item.id))
    }
    expect(meTexts()).toHaveLength(chatScript.length)
    expect(wrapper.get('button.prompt-bar').attributes('aria-label')).toBe('Start over')
    await wrapper.get('button.prompt-bar').trigger('click')
    expect(wrapper.findAll('button.card__ask')).toHaveLength(3)
    expect(wrapper.findAll('.msg')).toHaveLength(0)
  })

  it('follow-ups exclude asked questions', async () => {
    wrapper = mount(ChatHero)
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    expect(wrapper.findAll('.follow button')).toHaveLength(0)
    await vi.advanceTimersByTimeAsync(fullTime('who'))
    const follow = wrapper.findAll('.follow button').map((b) => b.text())
    expect(follow.length).toBeGreaterThan(0)
    expect(follow.length).toBeLessThanOrEqual(3)
    expect(follow).not.toContain('Who is Brian?')
    await wrapper.findAll('.follow button')[0].trigger('click')
    expect(meTexts()).toEqual(['Who is Brian?', follow[0]])
  })

  it('start over returns to the cards', async () => {
    wrapper = mount(ChatHero)
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    expect(wrapper.find('button.card__ask').exists()).toBe(false)
    await startOverBtn().trigger('click')
    expect(wrapper.findAll('button.card__ask')).toHaveLength(3)
    expect(wrapper.findAll('.msg')).toHaveLength(0)
  })

  it('live region receives the full answer only when typing completes', async () => {
    wrapper = mount(ChatHero)
    const live = () => wrapper.get('[aria-live]').text()
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    await vi.advanceTimersByTimeAsync(600 + 55 * 3)
    expect(wrapper.find('.msg--bot').text().length).toBeGreaterThan(0)
    expect(live()).toBe('')
    await vi.advanceTimersByTimeAsync(55 * words('who'))
    expect(live()).toBe(q('who').answer)
  })

  it('live region also announces the answer links', async () => {
    wrapper = mount(ChatHero)
    await wrapper.findAll('button.card__ask')[1].trigger('click')
    await vi.advanceTimersByTimeAsync(600 + 55 * words('built') + 500)
    const labels = q('built').links.map((l) => l.label).join(', ')
    expect(wrapper.get('[aria-live]').text()).toBe(`${q('built').answer} Links: ${labels}.`)
  })

  it('reduced motion shows the full answer immediately', async () => {
    window.matchMedia = vi.fn((query) => ({
      matches: query.includes('reduce'),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    wrapper = mount(ChatHero)
    await nextTick()
    await wrapper.findAll('button.card__ask')[0].trigger('click')
    expect(wrapper.find('.msg--bot').text()).toContain(q('who').answer)
    expect(wrapper.get('[aria-live]').text()).toBe(q('who').answer)
    expect(wrapper.find('.robot-avatar--thinking').exists()).toBe(false)
  })

  it('prompt bar asks the first remaining question', async () => {
    wrapper = mount(ChatHero)
    await wrapper.get('button.prompt-bar').trigger('click')
    expect(meTexts()).toEqual([chatScript[0].question])
  })
})
