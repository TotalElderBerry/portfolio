import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import ProgrammerCharacter from '../components/characters/ProgrammerCharacter.vue'
import RobotBuddy from '../components/characters/RobotBuddy.vue'

// Mount inside an <svg> so the SVG namespace is right.
function mountInSvg(component, props = {}, slots) {
  const Wrapper = defineComponent({
    render: () => h('svg', { viewBox: '0 0 200 200' }, [h(component, props, slots)]),
  })
  return mount(Wrapper)
}

describe('ProgrammerCharacter', () => {
  it('renders each pose class', () => {
    for (const pose of ['typing', 'headset', 'reading', 'wave']) {
      const root = mountInSvg(ProgrammerCharacter, { pose }).find('g.programmer')
      expect(root.classes()).toContain(`programmer--${pose}`)
    }
  })

  it('defaults to typing and animated', () => {
    const root = mountInSvg(ProgrammerCharacter).find('g.programmer')
    expect(root.classes()).toContain('programmer--typing')
    expect(root.classes()).not.toContain('is-static')
  })

  it('adds is-static when not animated', () => {
    const root = mountInSvg(ProgrammerCharacter, { animated: false }).find('g.programmer')
    expect(root.classes()).toContain('is-static')
  })

  it('headset pose renders headset; typing does not', () => {
    expect(mountInSvg(ProgrammerCharacter, { pose: 'headset' }).find('[data-part="headset"]').exists()).toBe(true)
    expect(mountInSvg(ProgrammerCharacter, { pose: 'typing' }).find('[data-part="headset"]').exists()).toBe(false)
  })

  it('reading pose renders two report sheets', () => {
    const w = mountInSvg(ProgrammerCharacter, { pose: 'reading' })
    expect(w.findAll('[data-part="report"]')).toHaveLength(2)
    expect(mountInSvg(ProgrammerCharacter, { pose: 'typing' }).findAll('[data-part="report"]')).toHaveLength(0)
  })
})

describe('RobotBuddy', () => {
  it('renders mood class and is-static when not animated', () => {
    for (const mood of ['idle', 'suggest', 'talk', 'handoff', 'wave']) {
      const root = mountInSvg(RobotBuddy, { mood }).find('g.buddy')
      expect(root.classes()).toContain(`buddy--${mood}`)
      expect(root.classes()).not.toContain('is-static')
    }
    const still = mountInSvg(RobotBuddy, { animated: false }).find('g.buddy')
    expect(still.classes()).toContain('buddy--idle')
    expect(still.classes()).toContain('is-static')
  })

  it('suggest mood renders a speech bubble slot', () => {
    const w = mountInSvg(RobotBuddy, { mood: 'suggest' }, { default: () => h('text', 'fix?') })
    const bubble = w.find('[data-part="bubble"]')
    expect(bubble.exists()).toBe(true)
    expect(bubble.text()).toContain('fix?')
    expect(mountInSvg(RobotBuddy, { mood: 'idle' }).find('[data-part="bubble"]').exists()).toBe(false)
  })
})
