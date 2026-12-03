# AI-Centered Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the single-page portfolio around Brian's AI work (building with AI tools, NativeCamp's AI teachers, AI inside Aurora), using an animated programmer and robot-buddy pair.

**Architecture:** Content stays data-driven in `src/content.js`. Two inline-SVG character components are animated with CSS keyframes, then composed into four scene components. A `useInView` composable drives one-time scroll reveals and pauses scene loops when they're off-screen. A `usePrefersReducedMotion` composable switches scenes to a static final frame.

**Tech Stack:** Vue 3 `<script setup>`, Vite 8, Tailwind 4, pnpm. Tests: Vitest + @vue/test-utils + jsdom (dev-only).

**Spec:** `docs/superpowers/specs/2026-12-03-ai-portfolio-design.md`

## Global Constraints

- No new **runtime** dependencies. Dev dependencies for testing only: `vitest`, `@vue/test-utils`, `jsdom`.
- Page width stays `max-w-3xl`. No horizontal scroll at 320px.
- Palette (exact): outline `#242930`, stroke ~2.2, round caps/joins; skin `#e8c4a0`; hair `#37322d`; hoodie `#526b82`; laptop `#596674`; code accents `#9fd0a8` / `#a8c3e0` / `#e8c48a`; robot body `#d9e0e7`, robot screen `#242930`, robot eyes `#9fd0a8`, antenna light `#e8c48a`.
- Character geometry follows the mockups: programmer in `.superpowers/brainstorm/84739-1796272190/content/character-poses-v2.html`, robot = option A in `.../content/ai-buddy.html`. (The folder is gitignored but present locally.)
- Every character/scene SVG has `aria-hidden="true"`. Meaning is always stated in adjacent text.
- `prefers-reduced-motion: reduce` → no loops, no reveals; scenes render their static final frame.
- Copy rules: never say Brian made the kits ("SKLoud's workflow kits"); never "built AI agents"; no metrics, user counts or model names; Aurora AI copy uses exactly "reads council reports and suggests reports"; Aurora copy describes the product ("Aurora uses AI to…"), not "I built the AI".
- AI tags (exact strings): `'Built with AI tools'` on every project; NativeCamp and Aurora also `'AI in product'`.

## Review Focus

1. **IntersectionObserver unavailable** (old browser, jsdom): reveal content must be visible, not stuck hidden → `useInView` sets `inView = true` immediately.
2. **Reduced motion**: a visitor whose device asks for reduced motion sees no movement at all, including no fade-ins, and each scene shows its final frame (terminal fully typed, report handed over).
3. **Content hidden before JS runs / hydration**: the hidden "pre-reveal" state is applied only after mount, so a slow script never leaves sections blank.
4. **320px phone**: scenes stack above text and scale down; no horizontal scroll.
5. **Off-screen scenes**: loops pause (`animation-play-state: paused`) when out of view, so the page doesn't burn CPU.

---

### Task 1: Test setup and content restructure

**Files:**
- Modify: `package.json` (add `"test": "vitest run"`; dev deps), `vite.config.js` (add `test: { environment: 'jsdom' }`)
- Modify: `src/content.js`
- Test: `src/__tests__/content.test.js`

**Interfaces:**
- Produces (exports from `src/content.js`):
  - `AI_TAGS = { tools: 'Built with AI tools', product: 'AI in product' }`
  - `hero: { headline: string, intro: string, stackLine: string }`
  - `workflow: { intro: string, steps: Array<{ title: string, detail: string }>, commands: string[] }`
  - `featuredProjects: Array<{ name, url, description, focus, stack: string[], ai: string[], aiNote?: string, image?, imageAlt?, scene?: 'teacher' | 'aurora', employer? }>`. Order: NativeCamp, Aurora, SKLoud, Pagvote.
  - `otherCompanyWork: Array<{ name, employer, url, description, stack, ai: string[] }>` (Sticker Japan, OzStickerPrinting, StickerDot)
  - `skillGroups`, `experience` (unchanged shape)
  - `selectedProjects` and `companyContributions` are removed.

- [ ] **Step 1: Install test tooling**

Run: `pnpm add -D vitest @vue/test-utils jsdom`. Add the `test` script and the vite `test` block.

- [ ] **Step 2: Write the failing test**

```js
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
  it('tags only NativeCamp and Aurora as AI in product', () => {
    expect(all().filter(p => p.ai.includes(AI_TAGS.product)).map(p => p.name)).toEqual(['NativeCamp', 'Aurora'])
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
```

- [ ] **Step 3: Run it and confirm it fails**

Run: `pnpm test`
Expected: FAIL (`AI_TAGS` / `featuredProjects` not exported)

- [ ] **Step 4: Rewrite `src/content.js` to the interface above**

Move the NativeCamp entry (with its image) into `featuredProjects`. Keep all existing URLs, stack and description text. Draft copy below is for Brian to edit, so mark it with `// DRAFT: Brian to confirm`:
- `hero.headline`: "Full-stack developer who builds with AI, and builds AI into products."
- `hero.intro`: "I'm Brian Keith G. Lisondra. I ship web products end to end with Claude Code and Codex in my workflow, with planning, review and tests in the loop, and I integrate AI features like real-time voice teachers into the products themselves."
- `workflow.intro`: "Day to day I build with Claude Code and OpenAI Codex, using SKLoud's workflow kits to keep every change planned, reviewed and tested."
- `workflow.steps` (4): Plan → Build with Claude Code / Codex → Review → Test & PR, with a one-line `detail` each.
- NativeCamp `aiNote`: "Voice AI teachers that hold live English conversation lessons, built on the OpenAI Realtime API."
- Aurora `aiNote`: "Aurora uses AI that reads council reports and suggests reports."

Trim the "AI in development" skill group to `Claude`, `OpenAI Codex` (keep logos). The workflow section now covers the rest.

- [ ] **Step 5: Run the tests and confirm they pass**

Run: `pnpm test` → PASS. (`App.vue` imports break until Task 6. `pnpm build` is not expected to pass yet.)

- [ ] **Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml vite.config.js src/content.js src/__tests__/content.test.js
git commit -m "feat: restructure content around AI work"
```

---

### Task 2: Motion composables

**Files:**
- Create: `src/composables/useInView.js`, `src/composables/usePrefersReducedMotion.js`
- Test: `src/__tests__/composables.test.js`

**Interfaces:**
- Produces:
  - `useInView(target: Ref<Element|null>, { once?: boolean = false, rootMargin?: string = '0px 0px -10% 0px' }) → { inView: Ref<boolean> }`. Observes on mount and disconnects on unmount. With `once`, stays true after the first intersection. If `window.IntersectionObserver` is undefined, `inView` is `true` right away.
  - `usePrefersReducedMotion() → Ref<boolean>`. Reads `matchMedia('(prefers-reduced-motion: reduce)')` and updates on `change`. Returns `false` if `matchMedia` is missing.

- [ ] **Step 1: Write failing tests** (mount a tiny component via `@vue/test-utils` that calls each composable)
  - `useInView › is true immediately when IntersectionObserver is missing`
  - `useInView › follows observer entries` (stub `IntersectionObserver` that captures its callback; fire `{ isIntersecting: true }` → true, then `false` → false)
  - `useInView › with once, stays true after leaving view`
  - `useInView › disconnects on unmount` (spy on `disconnect`)
  - `usePrefersReducedMotion › reflects matchMedia and its change event`
  - `usePrefersReducedMotion › is false without matchMedia`
- [ ] **Step 2:** `pnpm test` → those tests FAIL (modules missing)
- [ ] **Step 3:** Implement both composables per the interfaces.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: add in-view and reduced-motion composables`

---

### Task 3: Reveal wrapper

**Files:**
- Create: `src/components/Reveal.vue`
- Modify: `src/style.css` (add `.reveal`, `.reveal--armed`, `.reveal--shown`)
- Test: `src/__tests__/Reveal.test.js`

**Interfaces:**
- Consumes: `useInView(target, { once: true })`, `usePrefersReducedMotion()`
- Produces: `<Reveal as="div" :delay="0">…</Reveal>`. Props: `as: string = 'div'`, `delay: number = 0` (ms, applied as `transition-delay`). The root always has `.reveal`. It gets `.reveal--armed` only **after mount** and only when reduced motion is off, and `.reveal--shown` once in view.

CSS: `.reveal--armed:not(.reveal--shown) { opacity: 0; transform: translateY(12px) }`, with a `400ms ease-out` transition on opacity and transform. Under `prefers-reduced-motion: reduce`, `.reveal--armed` gets no transform, opacity 1, and no transition.

- [ ] **Step 1: Write failing tests**
  - `renders slot content without hidden state before mount` (render to string via `@vue/server-renderer` `renderToString`; markup has no `reveal--armed`)
  - `arms after mount and shows when in view` (stub IO; after mount has `reveal--armed`, not `reveal--shown`; fire intersect → has `reveal--shown`)
  - `never arms when reduced motion is on` (stub `matchMedia` → matches true)
  - `shows immediately without IntersectionObserver`
- [ ] **Step 2:** `pnpm test` → FAIL
- [ ] **Step 3:** Implement `Reveal.vue` + CSS.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: add scroll reveal wrapper`

---

### Task 4: Character components

**Files:**
- Create: `src/components/characters/ProgrammerCharacter.vue`, `src/components/characters/RobotBuddy.vue`, `src/components/characters/characters.css` (keyframes, imported by both)
- Test: `src/__tests__/characters.test.js`

**Interfaces:**
- Produces:
  - `ProgrammerCharacter` props: `pose: 'typing' | 'headset' | 'reading' | 'wave' = 'typing'`, `animated: boolean = true`. It renders a `<g>` (not a full `<svg>`) so scenes can place it inside their own `<svg viewBox>`. The root `<g>` has the class `programmer programmer--{pose}`, plus `is-static` when `!animated`.
  - `RobotBuddy` props: `mood: 'idle' | 'suggest' | 'talk' | 'handoff' | 'wave' = 'idle'`, `animated: boolean = true`. It renders a `<g class="buddy buddy--{mood}">`, plus `is-static` when `!animated`.
  - Both put programmer/robot geometry in a local coordinate box: programmer ≈ 0..140 × 0..180, robot ≈ 0..50 × 0..60, so scenes position them with `transform="translate(x y)"`.

Animations (keyframes from the mockups): blink, head bob, typing hands (`typing`), talking mouth (`headset`), eyes scanning (`reading`), one raised-hand wave of ~1.2s, then idle (`wave`). The robot floats, its antenna glows and its screen eyes blink. In `talk` its eyes pulse. In `wave` a small arm waves once. `.is-static *` sets `animation: none`. `.scene--paused *` sets `animation-play-state: paused` (the class is applied by scenes).

- [ ] **Step 1: Write failing tests**
  - `programmer renders each pose class` (loop the 4 poses → root has `programmer--{pose}`)
  - `headset pose renders headset; typing does not` (`[data-part="headset"]` exists only for `headset`)
  - `reading pose renders two report sheets` (`[data-part="report"]` count 2)
  - `robot renders mood class and is-static when not animated`
  - `robot suggest mood renders a speech bubble slot` (`[data-part="bubble"]` exists for `suggest`)
- [ ] **Step 2:** `pnpm test` → FAIL
- [ ] **Step 3:** Build both components. Port the SVG from the mockups and add `data-part` attributes to the parts the tests name.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: add programmer and robot buddy characters`

---

### Task 5: Scenes

**Files:**
- Create: `src/components/scenes/SceneFrame.vue`, `HeroScene.vue`, `WorkflowScene.vue`, `TeacherScene.vue`, `AuroraScene.vue`
- Test: `src/__tests__/scenes.test.js`

**Interfaces:**
- Consumes: `ProgrammerCharacter`, `RobotBuddy`, `useInView` (not `once`), `usePrefersReducedMotion`, `workflow.commands` from content.
- Produces:
  - `SceneFrame` renders `<div class="scene" :class="{ 'scene--paused': !inView, 'scene--static': reduced }"><svg viewBox="0 0 250 220" aria-hidden="true" focusable="false" class="w-full max-w-[240px] h-auto"><slot :animated="!reduced" /></svg></div>`.
  - Each scene is a no-prop component wrapping `SceneFrame`:
    - `HeroScene`: programmer `wave` + robot `wave`.
    - `WorkflowScene` props: `commands: string[]`. Programmer `typing`, robot `suggest`, and a terminal showing the commands appearing in order on a CSS loop (~4s). In a static frame, all commands are visible.
    - `TeacherScene`: programmer `headset`, robot `talk` inside an "AI teacher" bubble with a 7-bar waveform.
    - `AuroraScene`: programmer `reading`, robot `handoff`, and a "✦ Suggested" card. Static frame: the card is visible beside the programmer.

- [ ] **Step 1: Write failing tests**
  - `every scene svg is aria-hidden` (mount all 4 → `svg[aria-hidden="true"]`)
  - `workflow scene renders all commands in order` (text of `[data-part="command"]` equals `['/devkit:branch','/devkit:commit','/devkit:pr']`)
  - `reduced motion renders static frame` (stub matchMedia true → `.scene--static` present; characters have `is-static`)
  - `scene pauses when out of view` (stub IO; fire not-intersecting → `.scene--paused`; intersecting → removed)
- [ ] **Step 2:** `pnpm test` → FAIL
- [ ] **Step 3:** Implement the scenes. `.scene--static` CSS forces final-frame states (all commands `opacity:1`, suggested card shown, no loops).
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: add animated scenes`

---

### Task 6: Page restructure

**Files:**
- Modify: `src/App.vue`, `src/style.css`, `index.html` (meta description)
- Create: `src/components/AiTags.vue`
- Test: `src/__tests__/App.test.js`

**Interfaces:**
- Consumes: everything from Tasks 1–5.
- Produces: `AiTags` props `tags: string[]`, which renders `<ul class="ai-tags">` with one `<li>` per tag. `'AI in product'` gets an accent style; `'Built with AI tools'` gets a muted one.

Layout (exact order and IDs): header nav links `#work-with-ai`, `#projects`, `#skills`, `#other-work`, `#experience`, GitHub. Sections:
1. `#top` hero: text left, `HeroScene` right on `md+`; on mobile the scene sits above the text (`order-first md:order-none`). Uses `hero.headline`, `hero.intro`, `hero.stackLine`, and the existing "Explore selected projects" link.
2. `#work-with-ai` "How I build with AI": `workflow.intro`, a numbered `<ol>` of `workflow.steps`, and `WorkflowScene :commands="workflow.commands"`.
3. `#projects` featured: one full-width row per project (`grid md:grid-cols-[240px_1fr] gap-6`). The left cell holds `TeacherScene`/`AuroraScene` when `scene` is set, else the screenshot if there is an `image`, else nothing (single column). The right cell has focus, linked name with the external icon, employer (if any), description, `aiNote` (if any), `AiTags`, and stack.
4. `#skills`: unchanged markup.
5. `#other-work` "Other company work": existing text-only contribution rows plus `AiTags`.
6. `#experience`, footer: unchanged.

Wrap each section heading block and each project row in `<Reveal>` (project rows use `:delay="index * 60"`). `index.html` meta description: "Brian Keith G. Lisondra is a full-stack developer who builds with AI tools like Claude Code and Codex, and builds AI into products."

- [ ] **Step 1: Write failing tests** (mount `App` with IO stubbed as missing)
  - `renders sections in order` (ids: `top, work-with-ai, projects, skills, other-work, experience`)
  - `featured rows start with NativeCamp and show its Realtime note`
  - `NativeCamp and Aurora rows show both tags; SKLoud shows only Built with AI tools`
  - `other company work rows show Built with AI tools`
  - `workflow section names SKLoud's workflow kits`
  - `no horizontal-overflow classes`: none of the featured row elements has a fixed width over 320px (assert there's no `w-[` class > 320 on rows)
- [ ] **Step 2:** `pnpm test` → FAIL
- [ ] **Step 3:** Implement `App.vue`, `AiTags.vue`, CSS and meta.
- [ ] **Step 4:** `pnpm test` → PASS, and `pnpm build` → succeeds with no warnings about missing exports
- [ ] **Step 5: Commit** `feat: rebuild page around AI work with animated scenes`

---

### Task 7: Visual verification in the browser

**Files:** none. If issues come up, fix them in the owning task's files.

- [ ] **Step 1:** `pnpm dev`, and open the page in the built-in browser.
- [ ] **Step 2: Desktop (≥1024px)**. Check each scene against the mockups: hero wave plays once and then idles; terminal commands cycle; teacher waveform moves; Aurora card pops in. Each section reveals once as you scroll.
- [ ] **Step 3: 320px wide**. `document.documentElement.scrollWidth <= 320` (run in the console); scenes are above the text and readable.
- [ ] **Step 4: Reduced motion** (emulate `prefers-reduced-motion: reduce`). Nothing moves, all text is visible immediately, and the scenes show their final frames.
- [ ] **Step 5:** Scroll a scene off-screen and check, via `getComputedStyle` on an animated part, that `animationPlayState === 'paused'`.
- [ ] **Step 6:** Commit any fixes: `fix: visual polish from browser check`. Then hand the DRAFT copy (hero, workflow intro, NativeCamp note) to Brian for wording.
