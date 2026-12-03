import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import HeroScene from '../components/scenes/HeroScene.vue'
import WorkflowScene from '../components/scenes/WorkflowScene.vue'
import TeacherScene from '../components/scenes/TeacherScene.vue'
import AuroraScene from '../components/scenes/AuroraScene.vue'
import InsightsScene from '../components/scenes/InsightsScene.vue'

const commands = ['/devkit:branch', '/devkit:commit', '/devkit:pr']
const originalIO = window.IntersectionObserver
const originalMM = window.matchMedia

afterEach(() => {
  if (originalIO === undefined) delete window.IntersectionObserver
  else window.IntersectionObserver = originalIO
  if (originalMM === undefined) delete window.matchMedia
  else window.matchMedia = originalMM
})

describe('scenes', () => {
  it('every scene svg is aria-hidden', () => {
    const all = [
      mount(HeroScene),
      mount(WorkflowScene, { props: { commands } }),
      mount(TeacherScene),
      mount(AuroraScene),
      mount(InsightsScene),
    ]
    for (const w of all) {
      const svg = w.find('svg[aria-hidden="true"]')
      expect(svg.exists()).toBe(true)
      expect(svg.attributes('focusable')).toBe('false')
    }
  })

  it('workflow scene renders all commands in order', () => {
    const w = mount(WorkflowScene, { props: { commands } })
    expect(w.findAll('[data-part="command"]').map((n) => n.text())).toEqual(commands)
  })

  it('workflow bubble suggests one label per command, in order', () => {
    const w = mount(WorkflowScene, { props: { commands } })
    expect(w.findAll('[data-part="suggestion"]').map((n) => n.text())).toEqual([
      '\u2726 branch?',
      '\u2726 commit?',
      '\u2726 pr?',
    ])
  })

  it('reduced motion renders static frame', async () => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
    const w = mount(AuroraScene)
    await nextTick()
    expect(w.find('.scene--static').exists()).toBe(true)
    expect(w.find('g.programmer').classes()).toContain('is-static')
    expect(w.find('g.buddy').classes()).toContain('is-static')
    expect(w.find('[data-part="suggested-card"]').exists()).toBe(true)
  })

  it('insights scene shows an insight card with three chart bars', () => {
    const w = mount(InsightsScene)
    expect(w.find('[data-part="insight-card"]').exists()).toBe(true)
    expect(w.findAll('[data-part="insight-bar"]')).toHaveLength(3)
  })

  it('scene pauses when out of view', async () => {
    const instances = []
    window.IntersectionObserver = class {
      constructor(cb) {
        this.cb = cb
        this.observe = vi.fn()
        this.disconnect = vi.fn()
        instances.push(this)
      }
    }
    const w = mount(HeroScene)
    instances[0].cb([{ isIntersecting: false }])
    await nextTick()
    expect(w.find('.scene--paused').exists()).toBe(true)
    instances[0].cb([{ isIntersecting: true }])
    await nextTick()
    expect(w.find('.scene--paused').exists()).toBe(false)
  })
})
