<script setup>
import { experience, featuredProjects, hero, otherCompanyWork, skillGroups, workflow } from './content.js'
import BackgroundDecor from './components/BackgroundDecor.vue'
import AiTags from './components/AiTags.vue'
import Reveal from './components/Reveal.vue'
import HeroScene from './components/scenes/HeroScene.vue'
import TeacherScene from './components/scenes/TeacherScene.vue'
import AuroraScene from './components/scenes/AuroraScene.vue'
import InsightsScene from './components/scenes/InsightsScene.vue'
import WorkflowScene from './components/scenes/WorkflowScene.vue'

const scenes = { teacher: TeacherScene, aurora: AuroraScene, insights: InsightsScene }
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="site-header">
    <div class="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-5 sm:px-8">
      <a class="wordmark font-semibold tracking-tight" href="#top">Brian Lisondra<span class="accent-dot">.</span></a>
      <nav aria-label="Main navigation" class="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600 sm:gap-x-4">
        <a href="#work-with-ai">Work with AI</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#other-work">Other Work</a>
        <a href="#experience">Experience</a>
        <a href="https://github.com/TotalElderBerry" target="_blank" rel="noreferrer" aria-label="GitHub profile (opens in a new tab)">GitHub <svg class="external-link-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16"><path d="M9.5 2.5h4v4m-.25-3.75L7.5 8.5"/><path d="M12 8.5v3.25a1.75 1.75 0 0 1-1.75 1.75H4.25a1.75 1.75 0 0 1-1.75-1.75v-6A1.75 1.75 0 0 1 4.25 4h3.25"/></svg></a>
      </nav>
    </div>
  </header>

  <main id="main-content">
    <section id="top" class="hero-band has-decor bg-white">
      <BackgroundDecor variant="hero" />
      <div class="hero-section mx-auto grid max-w-3xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_240px] lg:py-28">
        <div class="order-first flex justify-center md:order-none md:justify-end">
          <HeroScene />
        </div>
        <div class="md:-order-1">
          <p class="hero-badge mb-5"><strong>{{ hero.experience.years }}</strong> {{ hero.experience.label }}</p>
          <h1 class="hero-title max-w-[21ch] text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-5xl">
            {{ hero.headline }}
          </h1>
          <div class="mt-7 max-w-2xl">
            <p class="text-lg leading-7 text-slate-600 sm:text-xl sm:leading-8">{{ hero.intro }}</p>
            <p class="mt-5 text-sm font-semibold text-slate-700">{{ hero.stackLine }}</p>
            <a class="inline-flex border-b border-slate-700 pb-1 pt-6 text-sm font-semibold text-slate-800" href="#projects">
              Explore selected projects
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="work-with-ai" class="section-band has-decor border-t border-slate-200 bg-white/60">
      <BackgroundDecor variant="section" />
      <div class="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal class="section-heading mb-10">
          <h2 class="section-title text-3xl font-semibold tracking-tight sm:text-4xl">How I build with AI</h2>
          <p class="mt-4 max-w-2xl text-base leading-7 text-slate-600">{{ workflow.intro }}</p>
        </Reveal>
        <div class="grid items-center gap-8 md:grid-cols-[1fr_240px]">
          <Reveal as="ol" class="divide-y divide-slate-200 border-y border-slate-200">
            <li v-for="(step, i) in workflow.steps" :key="step.title" class="grid grid-cols-[2rem_1fr] gap-3 py-4">
              <span class="text-sm font-semibold text-slate-500">{{ i + 1 }}</span>
              <div>
                <h3 class="font-semibold tracking-tight text-slate-900">{{ step.title }}</h3>
                <p class="mt-1 text-sm leading-6 text-slate-600">{{ step.detail }}</p>
              </div>
            </li>
          </Reveal>
          <div class="scene-cell order-first md:order-none">
            <WorkflowScene :commands="workflow.commands" />
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section-band has-decor border-y border-slate-200 bg-white/60">
      <BackgroundDecor variant="section" />
      <div class="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal class="section-heading mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 class="section-title text-3xl font-semibold tracking-tight sm:text-4xl">Products I helped shape and build</h2>
          </div>
          <!-- DRAFT: Brian to confirm -->
          <p class="max-w-md text-sm leading-6 text-slate-600">Products I've built and shipped, some with AI built into the experience.</p>
        </Reveal>

        <div class="grid gap-4">
          <Reveal v-for="(project, index) in featuredProjects" :key="project.name" as="div" :delay="index * 60">
            <article class="project-item grid gap-5 border border-slate-200 bg-white p-5 sm:p-6">
              <header class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div class="min-w-0">
                  <p class="project-eyebrow mb-1">{{ project.focus }}</p>
                  <h3 class="project-title text-2xl font-semibold tracking-tight sm:text-3xl">
                    <a :href="project.url" target="_blank" rel="noreferrer" :aria-label="`${project.name} website (opens in a new tab)`" class="project-link">{{ project.name }} <svg class="external-link-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16"><path d="M9.5 2.5h4v4m-.25-3.75L7.5 8.5"/><path d="M12 8.5v3.25a1.75 1.75 0 0 1-1.75 1.75H4.25a1.75 1.75 0 0 1-1.75-1.75v-6A1.75 1.75 0 0 1 4.25 4h3.25"/></svg></a>
                  </h3>
                  <p v-if="project.employer" class="mt-1 text-xs leading-5 text-slate-500">{{ project.employer }}</p>
                </div>
                <AiTags class="shrink-0" :tags="project.ai" />
              </header>
              <div v-if="project.image" class="project-visual" :class="{ 'project-visual--scene': project.scene }">
                <a :href="project.url" target="_blank" rel="noreferrer" class="browser-frame" :aria-label="`${project.name} homepage screenshot; open website (new tab)`">
                  <span class="browser-frame__bar" aria-hidden="true"><i></i><i></i><i></i></span>
                  <img :src="project.image" :alt="project.imageAlt" class="project-preview aspect-[16/10] w-full object-cover object-top" loading="lazy" decoding="async">
                </a>
                <div v-if="project.scene" class="scene-badge">
                  <component :is="scenes[project.scene]" />
                </div>
              </div>
              <div v-else-if="project.scene" class="scene-cell">
                <component :is="scenes[project.scene]" />
              </div>
              <div class="min-w-0">
                <p class="text-sm leading-6 text-slate-600">{{ project.description }}</p>
                <p v-if="project.aiNote" class="mt-2 text-sm leading-6 text-slate-600">{{ project.aiNote }}</p>
                <p class="mt-3 text-xs leading-5 text-slate-500"><span class="font-semibold text-slate-700">Stack:</span> {{ project.stack.join(' · ') }}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>

    <section id="skills" class="bg-white">
      <div class="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal class="section-heading mb-10">
          <h2 class="section-title text-3xl font-semibold tracking-tight sm:text-4xl">Tools for the whole stack</h2>
        </Reveal>
        <div class="divide-y divide-slate-200 border-y border-slate-200">
          <div v-for="group in skillGroups" :key="group.name" class="skill-row grid gap-3 py-5 sm:grid-cols-[200px_1fr] sm:gap-8">
            <h3 class="text-sm font-semibold">{{ group.name }}</h3>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm leading-6 text-slate-600">
              <span v-for="skill in group.skills" :key="skill.name" class="inline-flex items-center gap-1.5">
                <img v-for="logo in skill.logos" :key="logo" :src="`/images/tech/${logo}.svg`" alt="" aria-hidden="true" width="18" height="18" class="tech-logo" loading="lazy" decoding="async">
                <span>{{ skill.name }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="other-work" class="border-y border-slate-200 bg-white/60">
      <div class="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal class="section-heading mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 class="section-title text-3xl font-semibold tracking-tight sm:text-4xl">Other company work</h2>
          </div>
          <p class="max-w-md text-sm leading-6 text-slate-600">Sites I contributed to through my company roles.</p>
        </Reveal>
        <div class="divide-y divide-slate-200 border-y border-slate-200">
          <article v-for="item in otherCompanyWork" :key="item.name" class="contribution-row grid gap-2 py-5 sm:grid-cols-[1fr_220px_1.4fr] sm:items-start sm:gap-6">
            <h3 class="font-semibold tracking-tight">
              <a :href="item.url" target="_blank" rel="noreferrer" :aria-label="`${item.name} website (opens in a new tab)`" class="project-link">{{ item.name }} <svg class="external-link-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16"><path d="M9.5 2.5h4v4m-.25-3.75L7.5 8.5"/><path d="M12 8.5v3.25a1.75 1.75 0 0 1-1.75 1.75H4.25a1.75 1.75 0 0 1-1.75-1.75v-6A1.75 1.75 0 0 1 4.25 4h3.25"/></svg></a>
            </h3>
            <p class="text-xs leading-5 text-slate-500">{{ item.employer }}</p>
            <div>
              <p class="text-sm leading-6 text-slate-600">{{ item.description }}</p>
              <AiTags class="mt-2" :tags="item.ai" />
              <p class="mt-2 text-xs leading-5 text-slate-500"><span class="font-semibold text-slate-700">Stack:</span> {{ item.stack.join(' · ') }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="experience" class="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal class="section-heading mb-10">
        <h2 class="section-title text-3xl font-semibold tracking-tight sm:text-4xl">A compact work history</h2>
      </Reveal>
      <ol class="divide-y divide-slate-200 border-y border-slate-200">
        <li v-for="item in experience" :key="item.employer" class="experience-row grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6">
          <p class="text-sm font-medium text-slate-500">{{ item.dates }}</p>
          <p class="font-semibold text-slate-900">{{ item.employer }} <span class="font-normal text-slate-600">· {{ item.role }}</span></p>
        </li>
      </ol>
    </section>
  </main>

  <footer class="border-t border-slate-200">
    <div class="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>© 2026 Brian Keith G. Lisondra · Full Stack Developer</p>
      <a href="https://github.com/TotalElderBerry" target="_blank" rel="noreferrer" aria-label="Visit Brian Lisondra’s GitHub profile (opens in a new tab)" class="font-medium text-slate-900">GitHub <svg class="external-link-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16"><path d="M9.5 2.5h4v4m-.25-3.75L7.5 8.5"/><path d="M12 8.5v3.25a1.75 1.75 0 0 1-1.75 1.75H4.25a1.75 1.75 0 0 1-1.75-1.75v-6A1.75 1.75 0 0 1 4.25 4h3.25"/></svg></a>
    </div>
  </footer>
</template>
