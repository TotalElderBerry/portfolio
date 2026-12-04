import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { mount } from '@vue/test-utils'
import RobotAvatar from '../components/characters/RobotAvatar.vue'
import { usePointerTrack } from '../composables/usePointerTrack'

function stubMatchMedia({ fine }) {
  vi.stubGlobal('matchMedia', (query) => ({
    matches: query.includes('pointer: fine') ? fine : false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

function mountTracker() {
  const el = document.createElement('div')
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 })
  document.body.appendChild(el)
  let result
  const Comp = defineComponent({
    setup() {
      result = usePointerTrack(ref(el))
      return () => h('span')
    },
  })
  const wrapper = mount(Comp)
  return { el, wrapper, result }
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('RobotAvatar', () => {
  it('renders a standalone decorative svg at the given size', () => {
    const svg = mount(RobotAvatar, { props: { size: 96 } }).find('svg')
    expect(svg.attributes('aria-hidden')).toBe('true')
    expect(svg.attributes('width')).toBe('96')
    expect(svg.classes()).toContain('robot-avatar--idle')
  })

  it('clamps the pupil offset to ±2', () => {
    const w = mount(RobotAvatar, { props: { look: { x: 9, y: -9 } } })
    const pupils = w.findAll('[data-part="pupil"]')
    expect(pupils).toHaveLength(2)
    for (const p of pupils) expect(p.attributes('transform')).toBe('translate(2 -2)')
  })

  it('reflects state in a class', () => {
    const w = mount(RobotAvatar, { props: { state: 'thinking' } })
    expect(w.find('svg').classes()).toContain('robot-avatar--thinking')
  })
})

describe('usePointerTrack', () => {
  it('stays at rest on coarse pointers', () => {
    stubMatchMedia({ fine: false })
    const { el, result } = mountTracker()
    el.dispatchEvent(new MouseEvent('pointermove', { clientX: 100, clientY: 50 }))
    expect(result.look.value).toEqual({ x: 0, y: 0 })
  })

  it('maps position to -2..2', () => {
    stubMatchMedia({ fine: true })
    const { el, result } = mountTracker()
    el.dispatchEvent(new MouseEvent('pointermove', { clientX: 100, clientY: 50 }))
    expect(result.look.value.x).toBe(2)
    expect(result.look.value.y).toBe(0)
  })
})
