import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BackgroundDecor from '../components/BackgroundDecor.vue'

describe('BackgroundDecor', () => {
  it('is decorative only', () => {
    const w = mount(BackgroundDecor)
    expect(w.attributes('aria-hidden')).toBe('true')
    expect(w.classes()).toContain('bg-decor')
  })

  it('hero variant shows the full set of sparkles', () => {
    const w = mount(BackgroundDecor, { props: { variant: 'hero' } })
    expect(w.classes()).toContain('bg-decor--hero')
    expect(w.findAll('.bg-decor__spark')).toHaveLength(5)
  })

  it('section variant is lighter', () => {
    const w = mount(BackgroundDecor, { props: { variant: 'section' } })
    expect(w.classes()).toContain('bg-decor--section')
    expect(w.findAll('.bg-decor__spark')).toHaveLength(2)
  })
})
