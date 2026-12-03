# AI-centered portfolio with animated characters — design

Date: 2026-12-03 · Repo: TotalElderBerry/portfolio (Vue 3 + Vite + Tailwind 4, single page)

## Intent

Brian is a full-stack developer. He wants his portfolio to tell **hiring managers** that AI is central to how he works, in three concrete ways:

1. **Building with AI:** daily development in Claude Code and OpenAI Codex, run through **SKLoud's** workflow kits (devkit, pmkit, designkit: branch → commit → PR, sprint boards, prototypes, reviews). **He uses these kits; the SKLoud team made them.** All of his listed projects (SKLoud, Aurora, Pagvote, NativeCamp, Sticker Japan, OzStickerPrinting, StickerDot) were built using Claude Code or Codex.
2. **AI teachers at NativeCamp (Forty Degrees Celsius Inc., Jul 2024 – Dec 2025):** voice AI teachers built on the **OpenAI Realtime API**, used by learners on a commercial English-lessons service. This is the strongest AI piece.
3. **AI inside products:** Aurora's AI **reads council reports and suggests reports** (Brian confirmed this wording). The model isn't named; don't name one.

He also wants the site to feel alive with animation, centered on a **small programmer character** and an **AI robot buddy** who acts as the programmer's friend.

Why: hiring managers skim. Today AI appears only as a claim in the hero, a skill row, and one line on Aurora. The page needs to *show* the AI work, and the characters make it memorable.

## Goals

- In under 30 seconds, a hiring manager understands that Brian ships full-stack products using AI tools *and* builds AI into products, with his own judgment in the loop.
- NativeCamp's AI teachers are featured, not buried under "Company Contributions."
- Every project shows which kind of AI work it involved, if any.
- The animated characters carry the story: **the AI suggests, the developer decides.**

## Non-goals

- No new pages, blog, or CMS. It stays a single page with content in `src/content.js`.
- No live AI calls on the site (no chatbot, no API keys).
- No redesign of fonts or color palette. Keep the current slate theme.

## Anti-goals (a failure even if it works)

- **Overclaiming.** Never say Brian built the kits or "built AI agents" in general. Don't invent metrics, user counts or model names.
- **Exposing NativeCamp internals.** Describe what the AI teachers do and the API used, not proprietary architecture.
- **Flashy motion that hurts skimming or speed.** The text must read fine with every animation off.
- **Inaccessible motion.** Everything respects `prefers-reduced-motion`.

## Constraints

- Existing stack: Vue 3 `<script setup>`, Vite 8, Tailwind 4, pnpm. Deployed on Vercel (per `.gitignore`).
- **No new runtime dependencies** (approach A, below).
- Current page width is `max-w-3xl`, and the mobile layout must keep working down to 320px (the `body` min-width).
- Characters are decorative: `aria-hidden="true"`, and the meaning is always also stated in text.

## Approaches considered

- **A. Hand-built CSS + small Vue (chosen).** Inline SVG characters animated with CSS keyframes. An `IntersectionObserver` composable triggers scroll reveals and plays each scene when it enters the viewport. No new dependencies, small payload, and reduced motion is easy to handle. Cost: timed sequences need hand-tuning.
- **B. Animation library (GSAP / Motion for Vue).** Easier scroll choreography, but adds 30–70 KB of JS and pulls toward flashy. Rejected. If one scene later needs it, it can be added for that scene only.
- **C. Lottie / video.** Most polished for the least code, but heavy, opaque to screen readers and search engines, and costly to update. Rejected.

Brian picked **A**.

## Characters (decided with mockups)

Mockups are in `.superpowers/brainstorm/*/content/` (`character-poses-v2.html`, `ai-buddy.html`).

**Programmer:** line-drawing style (C) with the flat palette (A). Dark outline `#242930`, ~2.2 stroke, round caps. Skin `#e8c4a0`, hair `#37322d`, hoodie `#526b82` (the site `--accent`), laptop `#596674`, code-line accents `#9fd0a8` / `#a8c3e0` / `#e8c48a`. Idle behavior: blinks, gentle head bob, typing hands.

**AI buddy: little robot (A).** A rounded box body `#d9e0e7` with a dark screen face and green (`#9fd0a8`) pill eyes that blink, plus an antenna with a softly glowing `#e8c48a` light. It floats beside the programmer with a slow up-and-down motion. It is the programmer's friend: it offers, and the programmer accepts.

## Page structure and scenes

Order: Header → **Hero** → **How I build with AI** → **Featured work** (NativeCamp, Aurora, SKLoud, Pagvote) → Skills → Other company work (Sticker Japan, OzStickerPrinting, StickerDot) → Experience → Footer.

| Section | Scene | Text it must sit beside |
|---|---|---|
| Hero | Programmer typing; buddy floats in; both wave once, then idle. | New headline and intro: full-stack developer who builds *with* AI and builds AI *into* products. |
| How I build with AI | Terminal beside the pair. Buddy's bubble suggests the next command; the programmer "approves" and it appears: `/devkit:branch` → `/devkit:commit` → `/devkit:pr`. Loops while in view. | Short workflow steps (plan → build with Claude Code / Codex → review → test → PR), stating the kits are the team's. |
| NativeCamp (featured, first) | Programmer in a headset; **the buddy is the AI teacher**, talking with a live voice waveform. | What the AI teachers do and that they use the OpenAI Realtime API. Tag: *AI in product*. |
| Aurora | Programmer reading two reports; buddy hands over a "✦ Suggested" report. | AI reads council reports and suggests reports. Tag: *AI in product*. |
| SKLoud | Programmer typing; buddy pops up an "✦ Insight" card whose chart bars grow. | SKLoud generates AI insights for SK councils. Tags: *Built with AI tools*, *AI in product*. |
| Pagvote | No scene, just a scroll reveal. | Current copy. Tag: *Built with AI tools*. |

- **Layout (Claude's call):** the page stays `max-w-3xl`. The featured section drops the current uneven two-column grid. It becomes a stack of full-width rows, so a ~240px scene fits beside ~420px of text on `md`+ and sits above the text on mobile. On NativeCamp and Aurora, the scene takes the place of the screenshot. SKLoud keeps its screenshot. The hero and How-I-build sections use the same scene-beside-text pattern.
- Projects can carry **more than one tag** (the `ai` field is a list). That's Claude's call.
- Tags: **every** project, featured and "Other company work" alike, gets **Built with AI tools**. NativeCamp, Aurora and SKLoud also get **AI in product**.
- Every section heading and card fades and slides up subtly (~12px, ~400ms) the first time it enters view.
- **Reduced motion:** every scene shows a static final frame (the pair standing together, the terminal fully typed). No loops, no reveals.
- **Performance:** scenes pause their loops when out of view (toggle `animation-play-state` from the observer).

## Content changes (in `src/content.js`)

- Move NativeCamp from `companyContributions` to the featured list, first. Remaining company sites stay in "Other company work."
- Add per-project `ai` fields (tag + one-line description of AI's role) and a `workflow` list for the How-I-build section.
- Update the AI skill group so it no longer duplicates the new section; keep the Claude and OpenAI logos.
- Update `index.html` meta description to match the new headline.

## Left to the builder

- Component breakdown (e.g., `ProgrammerCharacter.vue`, `RobotBuddy.vue`, one scene component per section, a `useInView` composable), exact keyframes and timings, and SVG geometry, as long as they match the mockups' look.
- Responsive placement of scenes: beside the text on wide screens, above it on mobile, scaled down.
- Exact reveal easing and stagger.

## Calls Claude made (Brian to check)

- Aurora copy reuses Brian's own phrase, "reads council reports and suggests reports." It doesn't interpret further (drafting vs. recommending).
- Brian's personal role in Aurora's AI feature wasn't stated, so Aurora's copy describes what the product does ("Aurora uses AI to…"). It doesn't say "I built the AI."
- The How-I-build text names the kits as SKLoud's: "SKLoud's workflow kits."
- Layout and multi-tag decisions are marked inline above.

## Open — needs Brian's words

- Final hero headline and intro text (the builder drafts; Brian approves).
- NativeCamp AI teachers: Brian's specific role and a one-to-two-sentence description he's comfortable making public.
