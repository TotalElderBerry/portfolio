import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import fs from 'node:fs'
import path from 'node:path'
import App from '../App.vue'

const src = path.resolve(__dirname, '..')
const css = fs.readFileSync(path.join(src, 'style.css'), 'utf8')

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p) : [p]
  })
}

describe('brand', () => {
  it('uses the blue palette tokens', () => {
    for (const t of ['--accent: #1f5eff', '--ink: #0f1b2d', '--tint: #eef3ff', '--paper: #f7f9fc', '--accent-soft: #7fb0ff']) {
      expect(css).toContain(t)
    }
  })

  it('no component hard-codes the old slate accent', () => {
    const files = walk(path.join(src, 'components')).filter((f) => /\.(vue|css)$/.test(f))
    expect(files.length).toBeGreaterThan(0)
    for (const f of files) {
      const text = fs.readFileSync(f, 'utf8')
      expect(text, f).not.toContain('#526b82')
      expect(text, f).not.toContain('#9fd0a8" class="chr-robot-eye')
      expect(text, f).not.toContain('fill="#d9e0e7"')
      for (const m of text.matchAll(/<[^>]*chr-robot-eye[^>]*>/g)) expect(m[0], f).not.toMatch(/\sfill=/)
    }
  })

  it('no component contains sparkle glyphs', () => {
    for (const f of walk(path.join(src, 'components'))) {
      const text = fs.readFileSync(f, 'utf8')
      expect(text, f).not.toContain('\u2726')
      expect(text, f).not.toContain('&#10022;')
    }
  })

  it('no slop backgrounds remain', () => {
    expect(fs.existsSync(path.join(src, 'components/BackgroundDecor.vue'))).toBe(false)
    expect(css).not.toContain('bg-decor')
    expect(css).not.toContain('hero-badge')
  })
})

describe('layout', () => {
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

  it('page uses the wide container', () => {
    const html = wrapper.html()
    expect(html).not.toContain('max-w-3xl')
    expect(html.split('max-w-[1120px]').length - 1).toBeGreaterThanOrEqual(6)
  })
})
