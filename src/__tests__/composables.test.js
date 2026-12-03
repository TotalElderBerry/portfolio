import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { useInView } from '../composables/useInView.js'
import { usePrefersReducedMotion } from '../composables/usePrefersReducedMotion.js'

function mountInView(options) {
  let result
  const wrapper = mount(
    defineComponent({
      setup() {
        const el = ref(null)
        result = useInView(el, options)
        return () => h('div', { ref: el })
      },
    }),
  )
  return { wrapper, ...result }
}

function mountReduced() {
  let result
  const wrapper = mount(
    defineComponent({
      setup() {
        result = usePrefersReducedMotion()
        return () => h('div')
      },
    }),
  )
  return { wrapper, reduced: result }
}

describe('useInView', () => {
  const original = window.IntersectionObserver
  afterEach(() => {
    if (original === undefined) delete window.IntersectionObserver
    else window.IntersectionObserver = original
  })

  function stubObserver() {
    const instances = []
    window.IntersectionObserver = class {
      constructor(cb, opts) {
        this.cb = cb
        this.opts = opts
        this.observe = vi.fn()
        this.disconnect = vi.fn()
        instances.push(this)
      }
    }
    return instances
  }

  it('is true immediately when IntersectionObserver is missing', () => {
    delete window.IntersectionObserver
    const { inView } = mountInView()
    expect(inView.value).toBe(true)
  })

  it('follows observer entries', () => {
    const instances = stubObserver()
    const { inView } = mountInView()
    expect(inView.value).toBe(false)
    expect(instances[0].observe).toHaveBeenCalledTimes(1)
    expect(instances[0].opts.rootMargin).toBe('0px 0px -10% 0px')
    instances[0].cb([{ isIntersecting: true }])
    expect(inView.value).toBe(true)
    instances[0].cb([{ isIntersecting: false }])
    expect(inView.value).toBe(false)
  })

  it('with once, stays true after leaving view', () => {
    const instances = stubObserver()
    const { inView } = mountInView({ once: true })
    instances[0].cb([{ isIntersecting: true }])
    expect(inView.value).toBe(true)
    instances[0].cb([{ isIntersecting: false }])
    expect(inView.value).toBe(true)
  })

  it('disconnects on unmount', () => {
    const instances = stubObserver()
    const { wrapper } = mountInView()
    expect(instances[0].disconnect).not.toHaveBeenCalled()
    wrapper.unmount()
    expect(instances[0].disconnect).toHaveBeenCalled()
  })
})

describe('usePrefersReducedMotion', () => {
  const original = window.matchMedia
  afterEach(() => {
    if (original === undefined) delete window.matchMedia
    else window.matchMedia = original
  })

  it('reflects matchMedia and its change event', () => {
    let listener
    const mql = {
      matches: true,
      addEventListener: vi.fn((type, cb) => {
        if (type === 'change') listener = cb
      }),
      removeEventListener: vi.fn(),
    }
    window.matchMedia = vi.fn(() => mql)
    const { wrapper, reduced } = mountReduced()
    expect(window.matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)')
    expect(reduced.value).toBe(true)
    listener({ matches: false })
    expect(reduced.value).toBe(false)
    wrapper.unmount()
    expect(mql.removeEventListener).toHaveBeenCalledWith('change', listener)
  })

  it('is false without matchMedia', () => {
    delete window.matchMedia
    const { reduced } = mountReduced()
    expect(reduced.value).toBe(false)
  })
})
