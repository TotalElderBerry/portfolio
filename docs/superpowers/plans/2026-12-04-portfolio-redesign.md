# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio around a scripted, click-only chat hero with a blue brand, a wider layout and livelier but restrained motion, while keeping every existing section.

**Architecture:** Chat content lives in `src/content.js` as `chatScript`. A `useChat` composable owns the conversation state machine. Presentational components (`ChatHero`, `PromptBar`, `RobotAvatar`) render it with Vue `<Transition>`/`<TransitionGroup>`. Brand colors become CSS tokens used by both the page and the SVG characters (through classes, not hard-coded fills).

**Tech Stack:** Vue 3 `<script setup>`, Vite 8, Tailwind 4, pnpm, Vitest + @vue/test-utils + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md`

## Global Constraints

- No new runtime dependencies. Approach A: Vue `<Transition>`/`<TransitionGroup>` + CSS + small composables.
- **Visitors can never type:** no `<input>`, `<textarea>` or `contenteditable` anywhere in the page.
- Palette (exact): `--accent #1f5eff`, `--accent-soft #7fb0ff`, `--ink #0f1b2d`, `--heading #0f1b2d`, `--muted #5b6878`, `--line #e3e9f1`, `--tint #eef3ff`, `--paper #f7f9fc`. Robot body `#dfe8f7`. Code-line accents `#9fd0a8 #a8c3e0 #e8c48a` stay.
- Container `max-w-[1120px]` replaces every `max-w-3xl`. Long paragraphs `max-w-[65ch]`. No horizontal scroll at 320px.
- No AI-slop visuals: no ✦ sparkles, no dot grid, no purple, no glass, no gradient text, no glowing orbs. The only emoji is the greeting's 👋.
- Copy rules:
  - "SKLoud's workflow kits"
  - no AI model names (ChatGPT/OpenAI *product* names are fine)
  - Aurora's exact phrase "reads council reports and suggests reports"
  - no personal data beyond name, `lisondrabrian48@gmail.com` and the portfolio URL
  - stats are exactly **3 Years · 7 Products · 4 Companies**
- `prefers-reduced-motion: reduce` means: no float, no cursor-follow, no auto-typing (the bar shows the first unasked question, static), answers appear in full immediately with no thinking state, no hover transforms, no reveals.
- Brian's original CV (`~/Downloads/Lisondra__Brian_Keith.pdf`) is **never** copied into the repo.
- Commits: `git -c user.email=brianlisondra5355@gmail.com -c user.name="Brian Lisondra" commit`, message ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Branch `feature/ai-portfolio`.

## Review Focus

1. **Rapid clicks while an answer is typing:** a second click must be ignored, not interleave two answers. Test in Task 3: `ignores ask() while an answer is typing`.
2. **Start over mid-answer:** the typing timer must stop, and no stray words may land in a cleared conversation. Test in Task 3: `startOver() cancels an in-flight answer`.
3. **All seven questions asked:** the bar and follow-ups must not show an empty or undefined question. Test in Task 5: `offers start over once every question is asked`.
4. **Unmount mid-typing:** no timers may keep firing. Test in Task 3: `cleans up timers on unmount`.
5. **Screen readers:** the live region must announce each answer once, not every word. Test in Task 6: `live region receives the full answer only when typing completes`.

---

### Task 1: Brand palette, wider layout, recolored characters, removals

**Files:**
- Modify: `src/style.css` (the `:root` tokens; remove the `.bg-decor*`, `.has-decor` and `.hero-badge` rules), `src/App.vue` (every `max-w-3xl` → `max-w-[1120px]`; remove `BackgroundDecor` and `has-decor`; long paragraphs get `max-w-[65ch]`), `src/components/characters/*.vue`, `src/components/characters/characters.css`, `src/components/scenes/*.vue`
- Delete: `src/components/BackgroundDecor.vue`, `src/__tests__/BackgroundDecor.test.js`
- Test: `src/__tests__/brand.test.js`

**Interfaces:**
- Produces: CSS classes for SVG fills:
  - `.chr-accent { fill: var(--accent) }`
  - `.chr-accent-stroke { stroke: var(--accent) }`
  - `.chr-accent-soft { fill: var(--accent-soft) }`
  - `.chr-robot-body { fill: #dfe8f7 }`

  Every former `#526b82` fill becomes `.chr-accent`, every `#526b82` stroke becomes `.chr-accent-stroke`, robot eyes and antenna become `.chr-accent-soft`, and the robot body becomes `.chr-robot-body`.

- [ ] **Step 1: Write the failing tests** in `src/__tests__/brand.test.js`. Use `fs`/`path` and `import.meta.glob`-free node reads:
  - `uses the blue palette tokens`: `style.css` contains `--accent: #1f5eff`, `--ink: #0f1b2d`, `--tint: #eef3ff`, `--paper: #f7f9fc`, `--accent-soft: #7fb0ff`.
  - `no component hard-codes the old slate accent`: walk `src/components/**/*.{vue,css}` and expect no file to contain `#526b82`, `#9fd0a8" class="chr-robot-eye` or `fill="#d9e0e7"`. (Code-line `#9fd0a8` elsewhere is allowed. Assert specifically that no `chr-robot-eye` element has a `fill` attribute.)
  - `no slop backgrounds remain`: `src/components/BackgroundDecor.vue` does not exist, and `style.css` contains neither `bg-decor` nor `hero-badge`.
  - `page uses the wide container`: mount `App` (IO deleted, as in `App.test.js`). `wrapper.html()` contains no `max-w-3xl`, and contains `max-w-[1120px]` at least 6 times.
- [ ] **Step 2:** `pnpm test src/__tests__/brand.test.js` → FAIL
- [ ] **Step 3:** Implement the token swap, container swap, recolor classes and removals. Also update the hero markup minimally so it still compiles without the badge: delete the `hero-badge` `<p>`. Task 6 replaces the hero. Delete the App test `hero highlights 3 years…`, which tests a removed feature.
- [ ] **Step 4:** `pnpm test` → all pass. `pnpm build` → succeeds.
- [ ] **Step 5: Commit** `feat: blue brand palette and wider layout`

---

### Task 2: Content: chat script and CV-backed copy

**Files:**
- Modify: `src/content.js`, `src/__tests__/content.test.js`, `src/App.vue` (only the references to removed hero fields, so the build stays green)

**Interfaces:**
- Produces (exports from `src/content.js`):
  - `profile = { name: 'Brian Lisondra', title: 'Full-stack developer', status: 'Open to work', pitch: string, stats: [{ value: '3', label: 'Years' }, { value: '7', label: 'Products' }, { value: '4', label: 'Companies' }] }`
  - `hero = { greeting: "Hi, I'm Brian", subtitle: string }`. `subtitle` contains `3 years`. The fields `headline`, `intro`, `stackLine` and `experience` are removed.
  - `contact = { email: 'lisondrabrian48@gmail.com', github: 'https://github.com/TotalElderBerry', cv: '/brian-lisondra-cv.pdf' }`
  - `chatScript: Array<{ id: 'who'|'built'|'ai'|'stack'|'build'|'cv'|'hire', question: string, answer: string, links?: Array<{ label: string, href: string }> }>`, in exactly that id order, with the questions from the spec table.
  - `chatChips: [{ label: 'My stack', ask: 'stack' }, { label: 'How I build', ask: 'build' }, { label: 'Download CV', ask: 'cv' }, { label: 'Hire me', ask: 'hire' }]`
  - `experience[0].dates === 'Jan 2026 — Oct 2026'`

- [ ] **Step 1: Write the failing tests** (append to `content.test.js`, and remove the tests that referenced `hero.headline`/`hero.experience`, if any):
  - `chat script has the seven questions in order`: `chatScript.map(q => q.id)` equals `['who','built','ai','stack','build','cv','hire']`. Every `answer` is a non-empty string.
  - `cv and hire link to the public CV, email and GitHub`: `chatScript` `cv` links include `{ label: 'Download CV', href: '/brian-lisondra-cv.pdf' }`. The `hire` links include `href: 'mailto:lisondrabrian48@gmail.com'` and the GitHub URL.
  - `stats are 3 / 7 / 4`: `profile.stats.map(s => s.value)` equals `['3','7','4']`.
  - `Glophics ended October 2026`: `experience[0].dates` equals `'Jan 2026 — Oct 2026'`. No chat answer contains `currently at Glophics`.
  - `no personal data leaks`: `JSON.stringify` of every export contains none of `0946`, `Talamban`, `2001`, `christianbarral`, `hferolino`.
  - `NativeCamp answer credits the Realtime integration`: the `ai` answer matches `/integrated the OpenAI Realtime API/`.
  - `chips map to script ids`: every `chatChips[].ask` is a `chatScript` id.
- [ ] **Step 2:** `pnpm test src/__tests__/content.test.js` → FAIL
- [ ] **Step 3:** Write the content. Draft answers, from the spec's tables and its "Facts from the CV" section, carry `// DRAFT: Brian to confirm`. Copy for the `ai` answer: "Brian integrated the OpenAI Realtime API into NativeCamp's web app to power its voice AI teachers. Aurora uses AI that reads council reports and suggests reports, and SKLoud generates AI insights for SK councils. Every AI-assisted change is reviewed and tested before it ships." In `App.vue`, render `hero.greeting` in the `<h1>` and `hero.subtitle` in the paragraph, and delete the stack line. Task 6 replaces the hero properly.
- [ ] **Step 4:** `pnpm test` → all pass. `pnpm build` → OK.
- [ ] **Step 5: Commit** `feat: chat script and CV-backed content`

---

### Task 3: `useChat` conversation state machine

**Files:**
- Create: `src/composables/useChat.js`
- Test: `src/__tests__/useChat.test.js`

**Interfaces:**
- Consumes: the `chatScript` shape from Task 2. Tests may pass their own small script.
- Produces: `useChat(script, { reduced: Ref<boolean>, wordMs = 55, thinkMs = 600 }) → { view: Ref<'start'|'chat'>, messages: Ref<Array<{ id: number, from: 'me'|'bot', text: string, done: boolean, links?: Array<{ label, href }> }>>, busy: Ref<boolean>, remaining: ComputedRef<Array<ScriptItem>>, botState: Ref<'idle'|'thinking'|'answering'|'done'>, lastAnswer: Ref<string>, ask(id: string): void, startOver(): void }`.
  - `remaining` is the script items not yet asked, in script order.
  - `lastAnswer` is set to the full answer text only when an answer completes. It's for the live region.
  - `ask` ignores unknown ids, ids already asked, and calls while `busy`.
  - Typing flow: push the `me` message, set `botState` to `thinking` for `thinkMs` (skipped when reduced), then `answering` with words appended every `wordMs`, then `done` with `busy=false`. When reduced, the full text appears at once with `done: true`.
  - Timers are cleared on `startOver()` and on scope dispose (`onScopeDispose`).

- [ ] **Step 1: Write failing tests** with `vi.useFakeTimers()`, using `effectScope` to run the composable:
  - `ask() switches to chat view and adds the question`
  - `types the answer word by word, then marks it done` (advance `thinkMs`, check `botState==='answering'` and partial text; advance the remainder, check `done`, `botState==='done'`, `busy===false`, `lastAnswer` equal to the full answer)
  - `ignores ask() while an answer is typing`
  - `never asks the same question twice` (`remaining` excludes asked ids; a repeat `ask` is a no-op)
  - `reduced motion shows the full answer immediately` (no timers needed; `lastAnswer` set synchronously)
  - `startOver() cancels an in-flight answer` (ask, advance partway, `startOver()`, advance all timers; `messages` is empty, `view==='start'`, `busy===false`)
  - `cleans up timers on unmount` (stop the scope mid-typing; `vi.getTimerCount()` is 0)
- [ ] **Step 2:** `pnpm test src/__tests__/useChat.test.js` → FAIL
- [ ] **Step 3:** Implement `useChat`.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: scripted chat state machine`

---

### Task 4: `RobotAvatar` and cursor tracking

**Files:**
- Create: `src/components/characters/RobotAvatar.vue`, `src/composables/usePointerTrack.js`
- Modify: `src/components/characters/characters.css` (avatar states)
- Test: `src/__tests__/RobotAvatar.test.js`

**Interfaces:**
- Consumes: `RobotBuddy` geometry (copy its paths; don't import its `<g>`). `.chr-accent-soft` and `.chr-robot-body` from Task 1. `usePrefersReducedMotion`.
- Produces:
  - `<RobotAvatar :size="96" :state="'idle'|'thinking'|'answering'|'done'" :look="{ x: number, y: number }" />`. It renders a standalone `<svg viewBox="158 34 58 74" aria-hidden="true" focusable="false">` with root class `robot-avatar robot-avatar--{state}`. The pupils (`[data-part="pupil"]`, two of them) are translated by `look` clamped to ±2 on each axis.
  - `usePointerTrack(target: Ref<Element|null>) → { look: Ref<{x,y}> }`. On `pointermove` within `target`, it maps the pointer position relative to the target's center to −2..2. It stays `{0,0}` when `matchMedia('(pointer: fine)')` doesn't match or reduced motion is on, and removes its listener on unmount.

  CSS states: `thinking` pulses the eyes (opacity 0.4↔1, 600ms), `done` bounces once (translateY −4px, 400ms), and the avatar floats (from the mockup, 3s). The reduced-motion media query and `.is-static` disable all of it.

- [ ] **Step 1: Write failing tests**
  - `renders a standalone decorative svg at the given size`: `svg` has `aria-hidden="true"`, `width="96"`, and class `robot-avatar--idle`.
  - `clamps the pupil offset to ±2`: `look={x:9,y:-9}`, so each pupil's `transform` is `translate(2 -2)`.
  - `reflects state in a class`: `state='thinking'` → class `robot-avatar--thinking`.
  - `pointer track stays at rest on coarse pointers`: stub `matchMedia` with `matches:false` for `(pointer: fine)`, dispatch `pointermove`, and `look` stays `{x:0,y:0}`.
  - `pointer track maps position to −2..2`: stub fine pointer, set the target's `getBoundingClientRect` to `{left:0,top:0,width:100,height:100}`, and `pointermove` at (100,50) → `look.x===2`, `look.y===0`.
- [ ] **Step 2:** → FAIL
- [ ] **Step 3:** Implement both.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: robot avatar with states and cursor tracking`

---

### Task 5: `PromptBar` (auto-typing, click-only)

**Files:**
- Create: `src/components/chat/PromptBar.vue`
- Test: `src/__tests__/PromptBar.test.js`

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, `useInView` (pause when off-screen).
- Produces: `<PromptBar :questions="Array<{id, question}>" :paused="boolean" @ask="(id: string | null) => void" />`.
  - The root is a single `<button type="button" class="prompt-bar">` with `aria-label="Ask: {current question}"`. When `questions` is empty, the label is "Start over" and the shown text is "That's everything — start over?".
  - Inside, the auto-typing text `<span class="prompt-bar__text" aria-hidden="true">` cycles through `questions`: about 45ms/char typing, a 1.6s hold, erase, next. It pauses while `paused` or out of view. When reduced, it shows the first question statically.
  - The "Brian's assistant" pill and the "↑ Send" `<span class="prompt-bar__send">` are inside the button.
  - Clicking emits `ask` with the currently shown question's id, or `null` when empty (meaning start over).
  - Styling from the mockup: 22px radius, white, shadow, focus ring `--accent`.

- [ ] **Step 1: Write failing tests** (fake timers):
  - `has no text input`: no `input, textarea, [contenteditable]` in the wrapper.
  - `auto-types the first question` (advance 45ms × its length; `.prompt-bar__text` equals `questions[0].question`)
  - `click asks the question currently shown` (emits `ask` with `[questions[0].id]`)
  - `moves to the next question after the hold` (advance past type + hold + erase + type; the text equals `questions[1].question`)
  - `offers start over once every question is asked`: `questions=[]`, the text is `That's everything — start over?`, and a click emits `ask` with `[null]`.
  - `reduced motion shows the first question without typing`
- [ ] **Step 2:** → FAIL
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: click-only auto-typing prompt bar`

---

### Task 6: `ChatHero`, sticky header, hero swap in `App`

**Files:**
- Create: `src/components/chat/ChatHero.vue`, `src/composables/useScrolled.js`
- Modify: `src/App.vue` (replace the `#top` section with `<ChatHero />`; make the header sticky; delete `HeroScene` usage), `src/style.css` (chat and header styles from the mockup)
- Delete: `src/components/scenes/HeroScene.vue`, plus its cases in `scenes.test.js`
- Test: `src/__tests__/ChatHero.test.js`, update `src/__tests__/App.test.js`

**Interfaces:**
- Consumes: `profile`, `hero`, `chatScript`, `chatChips`, `featuredProjects` (the first three names and focus, for the Featured work card) from Task 2. `useChat` from Task 3. `RobotAvatar` and `usePointerTrack` from Task 4. `PromptBar` from Task 5.
- Produces:
  - `<ChatHero />`, with no props, rendered as `<section id="top">`.
  - `useScrolled(threshold = 24) → Ref<boolean>`. The header gets class `site-header--scrolled` when true.

Structure (from the spec's Hero section and the mockup):
- `RobotAvatar` (state from `botState`, look from `usePointerTrack` on the section).
- The profile card shows `profile.name`, two badges (`profile.title` and `profile.status`), `profile.pitch` and the three `profile.stats`.
- Header nav (in `App.vue`): How I build → `#work-with-ai`, Projects, Skills, Other work, Experience, GitHub ↗.
- The `<h1>` is `hero.greeting` + `<span class="wave" aria-hidden="true">👋</span>`. Then `hero.subtitle`, with "3 years" wrapped in `<b class="text-accent">`.
- The stage: `<Transition name="stage" mode="out-in">` between
  - (a) the start view: three cards with the stretched-button pattern. Each card has one `<button class="card__ask">` covering it. The Featured work card has a sibling `<a href="#projects" class="card__link">View all</a>` positioned above the button. The four chip `<button>`s follow.
  - (b) the conversation: `<TransitionGroup name="msg">` of messages. Bot messages show the robot mini-avatar. Links render after `done`. Follow-up buttons show `remaining.slice(0, 3)` after the last answer is done. A `↺ Start over` button calls `startOver()`.
- A visually hidden `<p class="sr-only" aria-live="polite">{{ lastAnswer }}</p>`.
- `PromptBar` with `:questions="remaining"` and `:paused="busy"`. On `@ask`, call `ask(id)`, or `startOver()` when `null`.
- The note "Answers are written by Brian. Nothing here is generated live."

- [ ] **Step 1: Write failing tests** in `ChatHero.test.js` (fake timers, IO deleted):
  - `has no way to type`: no `input, textarea, [contenteditable]`.
  - `each card asks its question`: clicking the three `.card__ask` buttons in order asks `who`, `built`, `ai`. Assert the `me` message text after each, using `startOver` between.
  - `chips ask their mapped questions`: `My stack` → the `stack` question text appears.
  - `View all is a link, not a nested button`: `a.card__link[href="#projects"]` exists and is not inside a `button`.
  - `follow-ups exclude asked questions`: after asking `who` and finishing, the follow-up buttons don't include "Who is Brian?" and there are at most 3.
  - `start over returns to the cards`
  - `live region receives the full answer only when typing completes`: mid-typing, `[aria-live]` is empty or shows the previous answer; after completion it equals the full `who` answer.
  - `reduced motion shows the full answer immediately`
- [ ] **Step 2:** Update `App.test.js`:
  - section ids are now `['top','work-with-ai','projects','skills','other-work','experience']` (unchanged)
  - the `<h1>` text contains `Hi, I'm Brian`
  - headings `Products I helped shape and build`, `Tools for the whole stack`, `Other company work` render in that order
  - the header gains `site-header--scrolled` after `window.scrollY = 100` and a `scroll` event (`await nextTick()`)
- [ ] **Step 3:** → FAIL
- [ ] **Step 4:** Implement. Transitions: stage fade + 10px over 300ms, msg fade-up over 220ms, header 200ms. Under reduced motion all transitions are 0ms, through the existing global rule.
- [ ] **Step 5:** `pnpm test` → PASS. `pnpm build` → OK.
- [ ] **Step 6: Commit** `feat: chat-first hero and sticky header`

---

### Task 7: Wider section layouts and hover motion

**Files:**
- Modify: `src/App.vue` (`#work-with-ai`, `#projects`), `src/style.css`, `src/components/scenes/SceneFrame.vue` (allow a larger max width through a `size` prop)
- Test: update `src/__tests__/App.test.js`

**Interfaces:**
- Consumes: Task 1 tokens. The existing `Reveal`, scenes and `AiTags`.
- Produces: `SceneFrame` prop `size: number = 240` (max px width). `WorkflowScene` passes `320`.

Layout:
- `#work-with-ai`: `md:grid-cols-[1fr_320px]`, steps left, scene right.
- `#projects` rows with a visual: `md:grid-cols-[55fr_45fr]`, with the visual (`.project-visual`) left and the text block (`header` + body) right. Rows without a visual (Pagvote) stay single-column.
- Project-row `Reveal` delay stays at `index * 60`, and skill rows get `Reveal` with `index * 60`.
- Hover (fine pointer only, `@media (hover: hover)`, disabled under reduced motion): `.project-item` lifts −3px with a shadow, `.scene-badge` scales to 1.03, and `.project-item:hover .buddy` rotates −4deg toward the screenshot.

- [ ] **Step 1: Write failing tests** in `App.test.js`:
  - `project rows with a visual use the two-column grid`: NativeCamp's article has the class `md:grid-cols-[55fr_45fr]`, and Pagvote's doesn't.
  - `workflow scene renders larger`: `#work-with-ai .scene svg` has the class `max-w-[320px]`.
  - `skill rows reveal`: `#skills .reveal` count ≥ `skillGroups.length`.
- [ ] **Step 2:** → FAIL
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `pnpm test` → PASS
- [ ] **Step 5: Commit** `feat: wide section layouts and hover motion`

---

### Task 8: Public CV PDF (Brian reviews before it ships)

**Files:**
- Create (outside the repo): `<scratchpad>/make-cv.swift`
- Create: `public/brian-lisondra-cv.pdf`
- Test: `src/__tests__/cv.test.js`

**Interfaces:**
- Consumes: Brian's CV text at `~/Downloads/Lisondra__Brian_Keith.pdf`, read with PDFKit. **Never copy that file into the repo.**
- Produces: `public/brian-lisondra-cv.pdf`, linked by `contact.cv`.

- [ ] **Step 1: Write the failing test** `cv.test.js`:
  - `public CV exists` (`fs.existsSync('public/brian-lisondra-cv.pdf')`)
  - `public CV has no private data`: read the file as latin1 and inflate any FlateDecode streams with node `zlib.inflateSync` in a try/catch per stream. The combined text must contain none of `0946`, `Talamban`, `June 14`, `Age`, `christianbarral`, `hferolino`, `0945`, `0927`, `REFERENCES`.
- [ ] **Step 2:** → FAIL
- [ ] **Step 3:** Write `make-cv.swift`:
  - Extract the text with PDFKit.
  - Drop the address and phone lines, the whole PERSONAL INFORMATION block, and everything from REFERENCES onward.
  - Lay out the rest with CoreText onto A4 pages: name as the title, then section headings in bold, body 10.5pt, `#0f1b2d`, and section headings in `#1f5eff`.
  - Write `public/brian-lisondra-cv.pdf`.
  - Run it with `swift make-cv.swift <in> <out>`.
- [ ] **Step 4:** `pnpm test src/__tests__/cv.test.js` → PASS
- [ ] **Step 5: STOP: the controller shows the generated PDF to Brian (SendUserFile) and waits for his OK before committing.** If he asks for changes, adjust and regenerate.
- [ ] **Step 6: Commit** (after his OK) `feat: add public CV without personal details`

---

### Task 9: Browser verification

**Files:** none (fixes go in the owning task's files)

- [ ] **Step 1:** `pnpm dev`, then open the site in the built-in browser.
- [ ] **Step 2: Desktop at 1280×900.** Check:
  - the hero matches the mockup: robot, greeting, three cards in a row, chips, prompt bar auto-typing
  - clicking a card swaps to the conversation and the answer types out; follow-ups and Start over work
  - the prompt bar asks the shown question, and after all seven it offers start over
  - the robot's eyes follow the cursor
  - the header goes sticky after scrolling
  - project rows sit in two columns
  - no console errors
- [ ] **Step 3: 320px wide.** `document.documentElement.scrollWidth === 320`, and the cards stack.
- [ ] **Step 4: No-typing check.** `document.querySelectorAll('input,textarea,[contenteditable]').length === 0`.
- [ ] **Step 5:** Open `/brian-lisondra-cv.pdf` in the browser; it loads.
- [ ] **Step 6:** Commit any fixes: `fix: polish from browser check`.
