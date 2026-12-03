import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

const originalIO = window.IntersectionObserver
let wrapper

beforeEach(() => {
  delete window.IntersectionObserver
  wrapper = mount(App)
})

afterEach(() => {
  wrapper.unmount()
  if (originalIO) window.IntersectionObserver = originalIO
})

const rows = () => wrapper.findAll('#projects article')
const row = (name) => rows().find((r) => r.find('h3').text().includes(name))
const tags = (r) => r.findAll('.ai-tags li').map((li) => li.text())

describe('App', () => {
  it('renders sections in order', () => {
    const ids = wrapper.findAll('main > section').map((s) => s.attributes('id'))
    expect(ids).toEqual(['top', 'work-with-ai', 'projects', 'skills', 'other-work', 'experience'])
  })

  it('hero highlights 3 years of full-stack web development above the headline', () => {
    const badge = wrapper.find('#top .hero-badge')
    expect(badge.text()).toBe('3 years of full-stack web development')
    const hero = wrapper.find('#top').html()
    expect(hero.indexOf('hero-badge')).toBeLessThan(hero.indexOf('<h1'))
  })

  it('featured rows start with NativeCamp and show its Realtime note', () => {
    expect(rows()[0].find('h3').text()).toContain('NativeCamp')
    expect(rows()[0].text()).toContain('Realtime')
  })

  it('NativeCamp, Aurora and SKLoud rows show both tags; Pagvote shows only Built with AI tools', () => {
    expect(tags(row('NativeCamp'))).toEqual(['Built with AI tools', 'AI in product'])
    expect(tags(row('Aurora'))).toEqual(['Built with AI tools', 'AI in product'])
    expect(tags(row('SKLoud'))).toEqual(['Built with AI tools', 'AI in product'])
    expect(tags(row('Pagvote'))).toEqual(['Built with AI tools'])
  })

  it('keeps project screenshots alongside scenes', () => {
    for (const name of ['NativeCamp', 'Aurora', 'SKLoud']) {
      expect(row(name).find('.scene svg').exists()).toBe(true)
      expect(row(name).find('img.project-preview').exists()).toBe(true)
    }
    expect(row('Aurora').find('img').attributes('src')).toBe('/images/aurora-home.jpg')
  })

  it('other company work rows show Built with AI tools', () => {
    const items = wrapper.findAll('#other-work article')
    expect(items.length).toBeGreaterThan(0)
    for (const item of items) expect(tags(item)).toContain('Built with AI tools')
  })

  it("workflow section names SKLoud's workflow kits", () => {
    expect(wrapper.get('#work-with-ai').text()).toContain("SKLoud's workflow kits")
  })

  it('no horizontal-overflow classes', () => {
    for (const r of rows()) {
      const classes = [r.classes(), ...r.findAll('*').map((e) => e.classes())].flat()
      for (const c of classes) {
        const m = c.match(/(?:^|:)(?:min-)?w-\[(\d+)px\]/)
        if (m) expect(Number(m[1])).toBeLessThanOrEqual(320)
      }
    }
  })
})
