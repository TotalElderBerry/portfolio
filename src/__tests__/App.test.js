import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import App from '../App.vue'
import { skillGroups } from '../content.js'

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

  it('the h1 greets as Brian', () => {
    const h1s = wrapper.findAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].text()).toContain("Hi, I'm Brian")
  })

  it('section headings render in order', () => {
    const headings = wrapper.findAll('h2').map((h) => h.text())
    const wanted = ['Products I helped shape and build', 'Tools for the whole stack', 'Other company work']
    const positions = wanted.map((t) => headings.indexOf(t))
    for (const p of positions) expect(p).toBeGreaterThanOrEqual(0)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('nav links point to the sections and GitHub', () => {
    const links = wrapper.findAll('header nav a').map((a) => [a.text(), a.attributes('href')])
    expect(links).toEqual([
      ['How I build', '#work-with-ai'],
      ['Projects', '#projects'],
      ['Skills', '#skills'],
      ['Other work', '#other-work'],
      ['Experience', '#experience'],
      ['GitHub ↗', 'https://github.com/TotalElderBerry'],
    ])
  })

  it('header becomes scrolled past the threshold', async () => {
    const header = wrapper.get('header.site-header')
    expect(header.classes()).not.toContain('site-header--scrolled')
    window.scrollY = 100
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.classes()).toContain('site-header--scrolled')
    window.scrollY = 0
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.classes()).not.toContain('site-header--scrolled')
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

  it('project rows with a visual use the two-column grid', () => {
    const cls = (name) => row(name).find('.project-visual').element.parentElement.className
    expect(cls('NativeCamp')).toContain('md:grid-cols-[55fr_45fr]')
    expect(row('Pagvote').find('.project-visual').exists()).toBe(false)
    expect(row('Pagvote').html()).not.toContain('md:grid-cols-[55fr_45fr]')
  })

  it('workflow scene renders larger', () => {
    expect(wrapper.get('#work-with-ai .scene svg').classes()).toContain('max-w-[320px]')
  })

  it('skill rows reveal', () => {
    expect(wrapper.findAll('#skills .reveal').length).toBeGreaterThanOrEqual(skillGroups.length)
  })
})
