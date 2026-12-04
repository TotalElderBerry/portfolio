# Portfolio redesign: chat-first hero, blue brand, wider layout — design

Date: 2026-12-04 · Repo: TotalElderBerry/portfolio, branch `feature/ai-portfolio` (PR #1) · Builds on `2026-12-03-ai-portfolio-design.md`

## Intent

Brian's portfolio works, but it feels plain next to other developer portfolios. He wants it to look current, carry a **blue** brand, and feel interactive, **without looking AI-generated**. His audience is still hiring managers.

The centerpiece is his own idea: a **chat-style hero** modeled on the Claude/ChatGPT start screen, where his robot buddy "answers" questions about his work. Every answer is scripted by Brian. Visitors **never type**.

Reference he supplied: an AI-assistant start screen. It has a blue orb, a "Hi, there 👋" greeting and subtitle, a row of three cards (dark profile card, task list, suggested prompt), a row of pill chips, and a large prompt box with a Send button. He also cited a Dribbble template ("Folior") for the wide layout, the stats row and the buttons. A clickable mockup approved by Brian is at `.superpowers/brainstorm/22303-1796356036/content/chat-hero.html`. It's local and gitignored. That mockup still has a typeable input; the final design removes it (see Chat).

## Goals

- The hero is a scripted chat that a hiring manager can explore in under a minute, through clicks only.
- The page is about 1100px wide and uses the space. Text keeps a readable measure of about 65ch.
- One clear blue brand runs through text accents, UI, the characters and the scenes.
- Characters and transitions feel alive but restrained.
- All existing sections stay, with their headings.

## Non-goals

- No live AI, no API, no backend.
- No dark mode in this round.
- No new pages, blog or CMS. Content stays in `src/content.js`.

## Anti-goals (a failure even if it works)

- **A free-text input.** Visitors must never be able to type. No `<input>` or `<textarea>`, and no contenteditable in the chat.
- **AI-slop visuals:** purple gradients, glassmorphism, gradient text, glowing orbs, ✦ sparkle confetti, dot-grid backgrounds or emoji-heavy UI. The one 👋 in the greeting is the only emoji.
- **Invented facts:** metrics, testimonials or claims Brian hasn't confirmed. All the earlier copy rules still hold ("SKLoud's workflow kits", no model names, Aurora's exact wording), except that the NativeCamp role is now confirmed by the CV (see below). No personal data beyond name, email and portfolio URL may appear on the site or in the public CV.
- **Motion that hurts reading:** nothing loops near body text, nothing animates on scroll beyond a one-time reveal, and every motion respects `prefers-reduced-motion`.

## Constraints

- Stack: Vue 3 `<script setup>`, Vite 8, Tailwind 4, pnpm, Vitest + @vue/test-utils + jsdom. Deployed on Vercel.
- **No new runtime dependencies.** Approach A, below.
- Must work from 320px wide up, with no horizontal scroll.
- Existing tests (42) are updated, not deleted, unless they test removed features (the background decor and the hero badge).

## Approaches considered

- **A. Vue built-in `<Transition>`/`<TransitionGroup>` + hand-written CSS + small composables (chosen).** It covers enter/leave swaps, list arrivals, hover, cursor-follow and scroll-state. It adds no dependency, keeps the page fast, and fits the reduced-motion pattern already in the code.
- **B. Motion for Vue (`motion-v`).** Springs and layout animations for less tuning, but about 20–30 KB more and a pull toward over-animation. Rejected for now; it can be added later for a single effect if one feels stiff.
- **C. GSAP + ScrollTrigger.** The most powerful scroll choreography, but the heaviest, the flashiest, and there's no long scroll story that needs it. Rejected.

## Design

### Layout and width
- Content container: **`max-w-[1120px]`** with the current side padding (px-5 / sm:px-8), replacing every `max-w-3xl`. Long paragraphs are capped at `max-w-[65ch]`.
- Header: brand wordmark on the left. Nav links: How I build (`#work-with-ai`), Projects, Skills, Other work, Experience, GitHub ↗. Once scrolled past about 24px, the header becomes sticky with a white background, a bottom border and a tighter height, with a 200ms transition.

### Brand palette (replaces the `:root` tokens)
| Token | Value | Use |
|---|---|---|
| `--accent` | `#1f5eff` | links, highlights, focus rings, primary hover, character hoodie |
| `--accent-soft` | `#7fb0ff` | robot eyes and antenna light |
| `--ink` | `#0f1b2d` | body text, Send button, dark profile card base |
| `--heading` | `#0f1b2d` | headings |
| `--muted` | `#5b6878` | secondary text |
| `--line` | `#e3e9f1` | borders |
| `--tint` | `#eef3ff` | tinted panels, user chat bubbles |
| `--paper` | `#f7f9fc` | page background |

- Character colors move to these tokens:
  - programmer hoodie: `#526b82` → `--accent`
  - robot eyes: `#9fd0a8` → `--accent-soft`
  - robot body: `#d9e0e7` → `#dfe8f7`
  - antenna light: → `--accent-soft`
  - code-line accents stay as they are
- The dark profile card uses `linear-gradient(160deg, #0f1b2d, #1a2b47)`. That's a navy-to-navy depth gradient, not a color gradient.

### Hero: scripted chat (`#top`)
Centered, top to bottom:
1. **Robot avatar** (`RobotBuddy` scaled to about 96px), floating and blinking. On fine-pointer devices its pupils follow the cursor within the hero, clamped to ±2px inside the screen face. States:
   - *idle*
   - *thinking*: eyes pulse while an answer is pending, about 600ms
   - *answering*: eyes steady
   - *done*: one small bounce
2. **Greeting:** `Hi, I'm Brian 👋`. The emoji waves once on load.
3. **Subtitle:** "Full-stack developer with **3 years** of experience who builds with AI, and builds AI into products. Ask my assistant anything about my work." "3 years" is in accent. This replaces the hero badge, so the `hero-badge` element is removed.
4. **Stage**, which holds either the **start view** or the **conversation**:
   - **Start view:**
     - Three cards (one column on mobile, three on md+). Each card is a `<button>` that asks its question:
       - **Profile (dark):** "Brian Lisondra" with a "Full-stack developer" badge, the pitch line, and stats **3 Years · 7 Products · 4 Companies**. It asks "Who is Brian?".
       - **Featured work:** a list of NativeCamp AI teachers (Voice AI), Aurora (Council planning) and SKLoud (AI insights), with the footer "Featured work · View all". It asks "What have you built?". The "View all" link instead scrolls to `#projects`.
       - **Suggested prompt:** "What do you build with AI, and how do you keep it reliable?" It asks that question.
     - Below the cards, four chips (`<button>`): **My stack**, **How I build**, **Download CV**, **Hire me**. Each asks its mapped question.
   - **Conversation** (replaces the start view):
     - Messages appear in order: the user bubble (right, tint background), then the robot's thinking, then the answer typed word by word (about 55ms per word, with a blinking caret).
     - When the answer finishes, up to three follow-up buttons appear. They are the questions not yet asked, in script order.
     - A **"↺ Start over"** button returns to the start view and clears the conversation.
     - Answers may contain links (CV, contact, scroll to a section). These render after typing completes.
5. **Prompt bar:** styled like the reference's prompt box (rounded 22px, white, shadow), with **no input element**.
   - Left: a pencil icon plus a line of text that **auto-types** each script question in turn (type about 45ms/char, hold 1.6s, erase, next).
   - Bottom row: a "Brian's assistant" pill on the left and a **↑ Send** button on the right.
   - Clicking anywhere on the bar or on Send asks the question currently showing.
   - It pauses while a conversation answer is typing and while the hero is off-screen.
6. **Note under the bar:** "Answers are written by Brian. Nothing here is generated live."

**Script** lives in `content.js` as `chatScript: Array<{ id, question, answer, links?: Array<{ label, href }> }>`. Draft answers are marked `// DRAFT: Brian to confirm` and follow the copy rules.

| id | Question | Draft answer |
|---|---|---|
| who | Who is Brian? | "Brian Keith G. Lisondra is a full-stack web developer with 3 years of experience, currently at Glophics. He works across Vue, Laravel and Rust, with Claude Code and Codex in his daily workflow." |
| built | What have you built? | The featured work summary. Link: "See projects" → `#projects`. |
| ai | What do you build with AI, and how do you keep it reliable? | The NativeCamp / Aurora / SKLoud lines from content, plus "Every AI-assisted change is reviewed and tested before it ships." |
| stack | What's your stack? | Summary of `skillGroups`. Link → `#skills`. |
| build | How do you use Claude Code? | Plan, build with Claude Code or Codex using SKLoud's workflow kits, review every diff, test, PR. Link → `#work-with-ai`. |
| cv | Can I see your CV? | One line, plus link "Download CV" → `/brian-lisondra-cv.pdf`. **Brian supplies the file.** Until then the link is hidden and the answer says the CV is available on request. |
| hire | How can I hire Brian? | One line, plus contact link(s). **Brian supplies them.** GitHub is the fallback link. |

Chip mapping: My stack → stack; How I build → build; Download CV → cv; Hire me → hire.

### Sections kept (same headings, same content)
In order after the hero:
1. **How I build with AI** (`#work-with-ai`): two columns at 1120px, with the steps list on the left and `WorkflowScene` on the right, scaled up to about 320px.
2. **Products I helped shape and build** (`#projects`): each row is a two-column grid on md+. The left column (about 55%) holds the framed screenshot with the scene card overlapping its corner. The right column holds the existing card header (eyebrow, big name, tags), description, AI note and stack. Pagvote, which has no visual, stays single-column. On mobile it's stacked, as today.
3. **Tools for the whole stack** (`#skills`): same rows, wider.
4. **Other company work** (`#other-work`): same rows, wider.
5. **A compact work history** (`#experience`): same list, wider.

### Removed
- `BackgroundDecor` (dot grid and sparkles), plus its CSS and test.
- `HeroScene` from the hero. The robot avatar replaces it; delete the component if nothing else uses it.
- The `hero-badge` and `hero.experience` content field. "3 years" now lives in the subtitle and stats.

### Motion
- **Chat swap:** a Vue `<Transition mode="out-in">` between the start view and the conversation. Fade plus 10px translate, 300ms. Messages use `<TransitionGroup>` with fade-up, 220ms.
- **Section reveal:** keep `Reveal`, plus a stagger of 60ms per item in lists (project rows, skill rows).
- **Hover:**
  - cards and chips lift 2–3px with a soft shadow (200ms)
  - the project row's scene card scales to 1.03
  - the robot in a project scene leans 4° toward the screenshot
- **Nav:** the sticky-header transition above. Anchor links scroll smoothly (already set in `html`).
- **Reduced motion:**
  - no cursor-follow, no float, no auto-typing (the bar shows the first question, static)
  - answers appear in full immediately; the thinking state is skipped
  - no hover transforms (colors only)
  - reveals are off (existing behavior)

### Accessibility
- All chat triggers are real `<button>`s with visible focus rings (`--accent`, 2px, offset 3px).
- The conversation container is `aria-live="polite"`. The live region announces the **full answer once**, when typing completes, not word by word.
- The prompt bar is a `<button>` with `aria-label="Ask: <current question>"`. The auto-typing text inside it is `aria-hidden`.
- The robot avatar is `aria-hidden`.

## Calls made after the builder check (Claude's calls, Brian to check)

- **Hero heading and content:**
  - The greeting `Hi, I'm Brian 👋` is the page's `<h1>`.
  - `hero.headline` and `hero.stackLine` are removed. `hero.intro` is replaced by `hero.subtitle` (the text above).
  - The "Explore selected projects" link is removed; the "View all" link and the chat answers' links replace it.
  - `index.html`'s meta description keeps the positioning sentence for search engines.
- **Prompt bar during a conversation:**
  - The bar stays visible and cycles only questions **not yet asked**. Questions are never repeated.
  - Once all seven are asked, the bar's text reads "That's everything — start over?" and clicking it does Start over.
  - Follow-up buttons follow the same not-yet-asked rule.
- **Nested controls:**
  - Cards use a stretched-button pattern: the card's `<button>` covers the card, and "View all" is a sibling `<a>` layered above it.
  - In the prompt bar, the whole bar is the single `<button>`. "↑ Send" is a visual label inside it (a `<span>`, not a second button).
- **Robot avatar:**
  - A new `RobotAvatar.vue` renders a standalone `<svg>` at a `size` prop. It reuses `RobotBuddy`'s geometry and adds a pupil offset (CSS variables) and `state: 'idle'|'thinking'|'answering'|'done'`.
  - `RobotBuddy` and its existing moods and tests stay as they are, apart from the recolor.
- **Recolor is global:**
  - Every use of the old accent `#526b82` in characters and scenes becomes `--accent`. That covers the hoodie, the waveform bars, the "Suggested"/"Insight" label text and the headset.
  - Robot eyes and antenna become `--accent-soft`.
  - Code-line accents (`#9fd0a8`, `#a8c3e0`, `#e8c48a`) stay, so the scenes keep some color.

## Left to the builder

- Component breakdown. Suggested: `ChatHero.vue`, `ChatCards.vue`, `ChatConversation.vue`, `PromptBar.vue`, a `useChat` composable for the state machine, `usePointerTrack`, and `useScrolled` for the header.
- Exact easing curves and the timings within the ranges above.
- How `RobotBuddy` takes a size and a pupil offset (props or CSS variables).
- Test layout. At minimum, cover:
  - no input/textarea exists
  - each card/chip/bar click asks the mapped question
  - follow-ups exclude asked questions
  - Start over resets
  - reduced motion shows full answers immediately
  - the live region gets the full answer
  - existing section headings render in order

## Brian's answers (2026-12-04)

- **Stats confirmed:** 3 years · 7 products (NativeCamp, Aurora, SKLoud, Pagvote and the three sticker shops) · 4 companies (Glophics, Forty Degrees Celsius, SKLoud, Azeus). They ship as final, not DRAFT.
- **CV:** Brian supplied his CV (`~/Downloads/Lisondra__Brian_Keith.pdf`, 3 pages). It contains his home address, phone, birthdate and two references' personal emails and phones, so **the original is never committed or published**.
  - The builder generates a **public CV PDF**, `public/brian-lisondra-cv.pdf`, from the CV's text. It drops the address, phone, age, birthdate, gender, status and the whole References section, and keeps name, portfolio URL, email, summary, education, achievements, certifications, work experience and skills.
  - Generate it with macOS PDFKit/CoreText through a small Swift script kept outside the repo (or any no-new-dependency method).
  - **Brian reviews the generated PDF before it ships.**
  - The "cv" answer links "Download CV" → `/brian-lisondra-cv.pdf`.
- **Contact:** use `lisondrabrian48@gmail.com` (from the CV, approved). "Hire me" answers with a `mailto:` link plus GitHub.

## Facts from the CV that change copy

- **Glophics ended October 2026.** `experience` becomes "Jan 2026 — Oct 2026". The "who" answer drops "currently at Glophics".
- **Current status (Claude's call, Brian to confirm):** the profile card badge reads "Open to work" alongside "Full-stack developer", and the "who" answer ends "He's open to new full-stack roles." Brian may replace this with a new role.
- **NativeCamp:** Brian personally *integrated the ChatGPT Realtime API* into the web application, which the CV confirms. Copy may now say it in first person or as "Brian integrated…". Use "OpenAI Realtime API", the product's current name, and still no model names. This lifts the earlier "no personal NativeCamp role claim" rule.
- **"stack" answer:** Vue, React, JavaScript, HTML/CSS; Laravel, CakePHP, Node.js, Java Spring Boot, Rust; Flutter and Java for mobile; C; AWS. Languages: Cebuano, Tagalog, English, intermediate Japanese.
- **"who" answer** may mention: BS Computer Science, University of Cebu (2024), Dean's Lister, AWS training by Accenture Technology Academy (May 2024), PhilNITS IT Passport passer (April 2024).
- **Glophics:** "Vue frontend and Laravel backend work across six systems, with deployments on AWS" is usable in the "who" or "built" answers.

## Still open

- Brian edits the draft chat answers before merge.
