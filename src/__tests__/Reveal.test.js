import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mount } from '@vue/test-utils'
import Reveal from '../components/Reveal.vue'

const originalIO = window.IntersectionObserver
const originalMM = window.matchMedia

function restore(key, value) {
  if (value === undefined) delete window[key]
  else window[key] = value
}

function stubObserver() {
  const instances = []
  window.IntersectionObserver = class {
    constructor(cb) {
      this.cb = cb
      this.observe = vi.fn()
      this.disconnect = vi.fn()
      instances.push(this)
    }
  }
  return instances
}

function stubReducedMotion(matches) {
  window.matchMedia = vi.fn(() => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

afterEach(() => {
  restore('IntersectionObserver', originalIO)
  restore('matchMedia', originalMM)
})

describe('Reveal', () => {
  it('renders slot content without hidden state before mount', async () => {
    const app = createSSRApp({
      render: () => h(Reveal, { as: 'section' }, { default: () => 'Hello' }),
    })
    const html = await renderToString(app)
    expect(html).toContain('Hello')
    expect(html).toContain('reveal')
    expect(html).not.toContain('reveal--armed')
  })

  it('arms after mount and shows when in view', async () => {
    const instances = stubObserver()
    const wrapper = mount(Reveal, { props: { delay: 120 }, slots: { default: 'Body' } })
    await nextTick()
    expect(wrapper.classes()).toContain('reveal')
    expect(wrapper.classes()).toContain('reveal--armed')
    expect(wrapper.classes()).not.toContain('reveal--shown')
    expect(wrapper.element.style.transitionDelay).toBe('120ms')
    instances[0].cb([{ isIntersecting: true }])
    await nextTick()
    expect(wrapper.classes()).toContain('reveal--shown')
  })

  it('never arms when reduced motion is on', async () => {
    stubObserver()
    stubReducedMotion(true)
    const wrapper = mount(Reveal, { slots: { default: 'Body' } })
    await nextTick()
    expect(wrapper.classes()).not.toContain('reveal--armed')
  })

  it('shows immediately without IntersectionObserver', async () => {
    delete window.IntersectionObserver
    const wrapper = mount(Reveal, { props: { as: 'section' }, slots: { default: 'Body' } })
    await nextTick()
    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.classes()).toContain('reveal--shown')
  })
})
