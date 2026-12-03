import { describe, it, expect } from 'vitest'
import { AI_TAGS, hero, workflow, featuredProjects, otherCompanyWork } from '../content.js'

const all = () => [...featuredProjects, ...otherCompanyWork]
const allText = () => JSON.stringify([hero, workflow, featuredProjects, otherCompanyWork])

describe('content', () => {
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
})
