<script setup lang="ts">
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { approach } from '~/content/approach'
import { artifactsFor } from '~/content/artifacts'
import { workExamples } from '~/content/projects/visibel'
import { processDetails } from '~/content/process'
import { evidence } from '~/content/projects/evidence'

const introduction =
  'I adapt these seven stages to the work at hand. A proposal may end with a roadmap, while a delivered application also needs acceptance testing and ongoing support.'
usePortfolioMeta('How I Work — Rory Rinaldo', introduction)

const stages = approach.stages.map(({ id, title }, index) => {
  const detail = processDetails[id]
  const items = detail.examples.map((key) => {
    const item = evidence.find((entry) => entry.id === key)
    if (!item) throw new Error('Unknown evidence ' + key)
    return item
  })
  return {
    id,
    title,
    example: workExamples[id],
    related: artifactsFor('visibel-ai', id),
    number: String(index + 1).padStart(2, '0'),
    detail,
    items,
  }
})

const activeStage = ref(stages[0]!.id)

function updateActiveStage() {
  const readingLine = Math.min(360, Math.max(120, window.innerHeight * 0.35))
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const current = atEnd
    ? stages.at(-1)
    : stages.findLast(({ id }) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= readingLine
      })
  activeStage.value = current?.id ?? stages[0]!.id
}

onMounted(() => {
  updateActiveStage()
  window.addEventListener('scroll', updateActiveStage, { passive: true })
  window.addEventListener('resize', updateActiveStage)
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveStage)
  window.removeEventListener('resize', updateActiveStage)
})
</script>

<template>
  <article>
    <header class="soft border-b border-line">
      <div class="wrap">
        <NuxtLink class="text-link" to="/">
          <ArrowLeft :size="17" aria-hidden="true" /> Back to home
        </NuxtLink>
        <h1>How I Work</h1>
        <p class="intro">{{ introduction }}</p>
      </div>
    </header>
    <div class="wrap layout">
      <nav aria-label="Process stages">
        <a
          v-for="stage in stages"
          :key="stage.id"
          :href="'#' + stage.id"
          :aria-current="activeStage === stage.id ? 'step' : undefined"
        >
          <span class="eyebrow">{{ stage.number }}</span>{{ stage.title }}
        </a>
      </nav>
      <div>
        <section
          v-for="{ id, title, number, detail, items, example, related } in stages"
          :id="id"
          :key="id"
          :class="{ current: activeStage === id }"
          :aria-labelledby="id + '-title'"
        >
          <span v-if="id === 'design'" id="architect-and-design" aria-hidden="true"></span>
          <span v-if="id === 'validate'" id="validate-and-improve" aria-hidden="true"></span>
          <p class="eyebrow stage-label">{{ number }} / {{ title }}</p>
          <h2 :id="id + '-title'">{{ detail.question }}</h2>
          <p class="practice">{{ detail.practice }}</p>
          <h3 class="eyebrow">Examples from my work</h3>
          <ProjectEvidence :items="items" link-projects />
          <div v-if="example" class="mt-7 border-l-2 border-guide pl-5">
            <NuxtLink class="text-link" :to="'/projects/visibel-ai#' + example.target">
              visibel.ai <ArrowRight :size="17" aria-hidden="true" />
            </NuxtLink>
            <p class="mt-2">{{ example.text }}</p>
            <NuxtLink
              v-for="artifact in related"
              :key="artifact.id"
              class="text-link mt-3 mr-4"
              :to="'/projects/' + artifact.project + '#' + artifact.id"
              >{{ artifact.title }}</NuxtLink
            >
          </div>
        </section>
        <div class="border-t border-line pt-8">
          <p>{{ approach.feedback }}</p>
          <NuxtLink class="text-link mt-5" to="/projects"
            >View all projects <ArrowRight :size="17" aria-hidden="true"
          /></NuxtLink>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
header {
  padding-block: clamp(40px, 5vw, 80px);
}
h1 {
  margin-block: 36px 20px;
}
.intro {
  max-width: 62ch;
  font-size: clamp(1rem, 1.5vw, 1.25rem);
}
.layout {
  display: grid;
  grid-template-columns: 26% minmax(0, 1fr);
  gap: 9%;
  padding-block: clamp(48px, 6vw, 88px) var(--section-space);
}
nav {
  position: sticky;
  max-height: calc(100svh - var(--header-height) - 56px);
  overflow-y: auto;
  top: 112px;
  align-self: start;
}
nav a {
  display: flex;
  align-items: baseline;
  gap: 16px;
  font-weight: 550;
  padding: 14px 12px;
  border-bottom: 1px solid var(--color-line);
}
nav a:hover {
  color: var(--color-accent);
}
nav a[aria-current='step'] {
  background: var(--color-background);
  box-shadow: inset 3px 0 var(--color-accent);
  font-weight: 700;
}
.stage-label {
  display: flex;
  align-items: center;
}
.stage-label::before {
  content: '';
  width: 0;
  height: 2px;
  background: currentColor;
}
.current .stage-label::before {
  width: 28px;
  margin-right: 12px;
}
@media (prefers-reduced-motion: no-preference) {
  nav a {
    transition:
      background-color 180ms,
      box-shadow 180ms,
      color 180ms;
  }
  .stage-label::before {
    transition:
      width 180ms ease-out,
      margin-right 180ms ease-out;
  }
}
section {
  scroll-margin-top: 24px;
  padding-bottom: clamp(48px, 6vw, 88px);
}
section + section {
  border-top: 1px solid var(--color-line);
  padding-top: clamp(40px, 5vw, 68px);
}
h2 {
  margin-block: 14px 20px;
  font-size: clamp(2rem, 3.3vw, 3rem);
}
.practice {
  font-size: clamp(1rem, 1.3vw, 1.125rem);
}
h3 {
  margin-top: 32px;
}
@media (max-width: 859px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 44px;
    padding-top: 20px;
  }
  nav {
    position: static;
    max-height: none;
    overflow: visible;
  }
  nav a {
    padding-block: 10px;
  }
}
</style>
