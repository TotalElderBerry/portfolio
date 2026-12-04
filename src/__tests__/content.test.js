import { describe, it, expect } from 'vitest'
import * as content from '../content.js'
import { AI_TAGS, hero, workflow, featuredProjects, otherCompanyWork, profile, contact, chatScript, chatChips, experience } from '../content.js'

const all = () => [...featuredProjects, ...otherCompanyWork]
const allText = () => JSON.stringify([hero, profile, workflow, featuredProjects, otherCompanyWork, chatScript])

describe('content', () => {
  it('built answer does not claim four companies', () => {
    expect(chatScript.find(i => i.id === 'built').answer).not.toContain('four companies')
  })
  it('featuredCard lists the hero card lines from the spec', () => {
    expect(content.featuredCard).toEqual([
      { name: 'NativeCamp AI teachers', tag: 'Voice AI' },
      { name: 'Aurora', tag: 'Council planning' },
      { name: 'SKLoud', tag: 'AI insights' },
    ])
  })
  it('features NativeCamp first, then Aurora, SKLoud, Pagvote', () => {
    expect(featuredProjects.map(p => p.name)).toEqual(['NativeCamp', 'Aurora', 'SKLoud', 'Pagvote'])
  })
  it('tags every project as built with AI tools', () => {
    for (const p of all()) expect(p.ai).toContain(AI_TAGS.tools)
  })
  it('tags only NativeCamp, Aurora and SKLoud as AI in product', () => {
    expect(all().filter(p => p.ai.includes(AI_TAGS.product)).map(p => p.name)).toEqual(['NativeCamp', 'Aurora', 'SKLoud'])
  })
  it('describes SKLoud AI insights for SK councils', () => {
    const skloud = featuredProjects[2]
    expect(skloud.aiNote).toContain('AI insights for SK councils')
    expect(skloud.scene).toBe('insights')
  })
  it('mentions the OpenAI Realtime API on NativeCamp', () => {
    expect(featuredProjects[0].aiNote).toMatch(/OpenAI Realtime API/)
    expect(featuredProjects[0].scene).toBe('teacher')
  })
  it('uses Brian\'s exact Aurora wording', () => {
    const aurora = featuredProjects[1]
    expect(aurora.aiNote).toContain('reads council reports and suggests reports')
    expect(aurora.aiNote).not.toMatch(/\bI built\b/i)
    expect(aurora.scene).toBe('aurora')
  })
  it('attributes the kits to SKLoud and lists the PR flow', () => {
    expect(workflow.intro).toContain("SKLoud's workflow kits")
    expect(workflow.commands).toEqual(['/devkit:branch', '/devkit:commit', '/devkit:pr'])
  })
  it('never overclaims', () => {
    const t = allText()
    expect(t).not.toMatch(/built AI agents|my kits|I (built|made|created) the kits/i)
    expect(t).not.toMatch(/\b(GPT-\d|Claude \w+ \d|Sonnet|Opus|Haiku)\b/)
  })

  it('chat script has the seven questions in order', () => {
    expect(chatScript.map(q => q.id)).toEqual(['who', 'built', 'ai', 'stack', 'build', 'cv', 'hire'])
    for (const q of chatScript) {
      expect(q.question.length).toBeGreaterThan(0)
      expect(q.answer.length).toBeGreaterThan(0)
    }
  })
  it('cv and hire link to the public CV, email and GitHub', () => {
    const by = id => chatScript.find(q => q.id === id)
    expect(by('cv').links).toContainEqual({ label: 'Download CV', href: '/brian-lisondra-cv.pdf' })
    const hrefs = by('hire').links.map(l => l.href)
    expect(hrefs).toContain('mailto:lisondrabrian48@gmail.com')
    expect(hrefs).toContain(contact.github)
  })
  it('stats are 3 / 7 / 4', () => {
    expect(profile.stats.map(s => s.value)).toEqual(['3', '7', '4'])
    expect(profile.stats.map(s => s.label)).toEqual(['Years', 'Products', 'Companies'])
    expect(hero.subtitle).toContain('3 years')
  })
  it('Glophics ended October 2026', () => {
    expect(experience[0].dates).toBe('Jan 2026 — Oct 2026')
    expect(JSON.stringify(chatScript)).not.toContain('currently at Glophics')
  })
  it('no personal data leaks', () => {
    const t = JSON.stringify(content)
    for (const bad of ['0946', 'Talamban', '2001', 'christianbarral', 'hferolino']) expect(t).not.toContain(bad)
  })
  it('NativeCamp answer credits the Realtime integration', () => {
    expect(chatScript.find(q => q.id === 'ai').answer).toMatch(/integrated the OpenAI Realtime API/)
    expect(featuredProjects[0].aiNote).toMatch(/integrated the OpenAI Realtime API/)
  })
  it('chips map to script ids', () => {
    const ids = chatScript.map(q => q.id)
    expect(chatChips.map(c => c.ask)).toEqual(['stack', 'build', 'cv', 'hire'])
    for (const c of chatChips) expect(ids).toContain(c.ask)
  })
})
