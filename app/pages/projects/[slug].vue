<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { studies } from '~/content/projects/dgos'
import { evidence } from '~/content/projects/evidence'
import { projects } from '~/content/projects'
import { categories } from '~/content/projects/model'

const slug = useRoute().params.slug
const project = projects.find((item) => item.slug === slug)
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const client = project.category === 'enterprise' ? project.clientShort : undefined
const title = [project.title, client, 'Rory Rinaldo'].filter(Boolean).join(' — ')
usePortfolioMeta(title, project.overview, project.cover?.src, project.cover?.alt)

const isVisibel = project.slug === 'visibel-ai'
const study = studies[project.slug]
const items = evidence.filter((item) => item.project === project.slug)
const facts = [
  { label: 'Delivery status', value: study?.status },
  { label: 'Client', value: project.client },
  { label: 'Initiative', value: project.initiative },
  { label: 'Organization', value: project.organization },
  { label: 'Year', value: project.year },
  { label: 'Role', value: project.role },
  { label: 'Engagement', value: study ? undefined : project.engagement },
]
if (project.category === 'consulting') facts.push({ label: 'Solution Area', value: project.area })
if (project.category === 'product')
  facts.push({ label: isVisibel ? 'Domain' : 'Contribution Area', value: project.area })
if ('classification' in project) facts.push({ label: 'Focus', value: project.classification })

const visibleFacts = facts.filter((fact) => fact.value)

const isConsulting = project.category === 'consulting'
const overviewHeading = {
  enterprise: 'Project Overview',
  consulting: 'Engagement Overview',
  product: 'Product Overview',
  independent: 'Project Overview',
  other: 'Project Overview',
}[project.category]

const related = projects.filter((item) => project.related?.includes(item.id))
const sections = study
  ? [
      { title: 'Business Context', text: study.context },
      { title: 'Problems & Challenges', text: study.challenge },
      { title: 'Scope of Contribution', items: study.scope },
      {
        title: study.status === 'Audit Support' ? 'Assessment Support' : 'Analysis & Design',
        text: study.analysis,
      },
      {
        title: study.status === 'Audit Support' ? 'Audit Preparation' : 'Solution Overview',
        text: study.solution,
      },
    ]
  : [
      { title: 'Business Context', text: project.context },
      { title: 'Role & Responsibilities', items: project.responsibilities },
      {
        title: isConsulting ? 'Professional Contribution' : 'Key Contributions',
        items: project.contributions,
      },
      { title: 'Proposal Scope', text: isConsulting && project.proposalScope },
      {
        title: 'Key Features',
        items: 'classification' in project ? project.features : undefined,
      },
      {
        title: 'classification' in project ? 'System Design' : 'Solution Design',
        text: project.design,
      },
      { title: 'Deliverables', items: project.deliverables },
      { title: 'Technology Stack', items: project.stack },
    ].filter((section) => section.text || section.items?.length)
</script>

<template>
  <article class="project-detail">
    <header class="soft">
      <div class="wrap">
        <NuxtLink class="text-link" to="/projects"
          ><ArrowLeft :size="17" aria-hidden="true" /> All projects</NuxtLink
        >
        <p class="detail-category">{{ categories[project.category] }}</p>
        <h1>{{ project.title }}</h1>
        <RepositoryLink
          v-if="project.repository"
          :href="project.repository"
          :title="project.title"
          class="mt-4"
        />
      </div>
    </header>
    <div class="wrap detail-body">
      <dl>
        <div v-for="fact in visibleFacts" :key="fact.label">
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      </dl>
      <div class="detail-copy">
        <img
          v-if="project.cover"
          :src="project.cover.src"
          :alt="project.cover.alt"
          class="mb-8 w-full rounded-sm"
        />
        <section>
          <h2>{{ overviewHeading }}</h2>
          <p>{{ project.overview }}</p>
        </section>
        <VisibelCaseStudy v-if="isVisibel" />
        <section v-if="project.category === 'enterprise' && project.phases?.length">
          <h2>Role &amp; Responsibilities</h2>
          <ol class="phases">
            <li v-for="phase in project.phases" :key="phase.title">
              <h3>{{ phase.title }}</h3>
              <p>{{ phase.text }}</p>
            </li>
          </ol>
        </section>
        <section v-for="section in sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p v-if="section.text">{{ section.text }}</p>
          <ul v-else class="list-disc space-y-2 pl-5 marker:text-accent">
            <li v-for="item in section.items" :key="item">{{ item }}</li>
          </ul>
        </section>
        <section v-if="items.length">
          <h2>Supporting Artifacts</h2>
          <p v-if="project.slug === 'project-management-system'" class="mb-5 text-sm">
            These retrospective summaries describe the work and supporting records. Original project
            documents remain private.
          </p>
          <ProjectEvidence :items="items" />
        </section>
        <section v-if="study">
          <h2>Related Competencies</h2>
          <p>{{ study.skills.join(' · ') }}</p>
        </section>
        <section v-if="project.gallery?.length">
          <h2>Screenshots</h2>
          <img
            v-for="image in project.gallery"
            :key="image.src"
            :src="image.src"
            :alt="image.alt"
            loading="lazy"
            class="mt-5 rounded-sm"
          />
        </section>
        <a v-if="project.demo" :href="project.demo" class="text-link mt-8"
          >Live demo <ArrowUpRight :size="16" aria-hidden="true"
        /></a>
        <section v-if="related.length">
          <h2>
            {{ project.category === 'product' ? 'Related Client Projects' : 'Related Projects' }}
          </h2>
          <ul>
            <li v-for="item in related" :key="item.id">
              <NuxtLink class="text-link" :to="'/projects/' + item.slug"
                >{{ item.title }} <ArrowRight :size="16" aria-hidden="true"
              /></NuxtLink>
            </li>
          </ul>
        </section>
        <NuxtLink
          class="text-link category-link"
          :to="{ path: '/projects', query: { category: project.category } }"
        >
          {{ categories[project.category] }} <ArrowRight :size="16" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
header {
  padding-block: clamp(44px, 6vw, 96px);
  border-bottom: 1px solid var(--color-line);
}
.detail-category {
  margin: 48px 0 18px;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  font-weight: 600;
}
.category-link {
  margin-top: 40px;
}
h1 {
  max-width: 23ch;
}
.detail-body {
  display: grid;
  grid-template-columns: 28% 1fr;
  gap: 9%;
  padding-block: clamp(40px, 5vw, 72px) 96px;
}
dl {
  align-self: start;
}
dl div {
  padding-block: 16px;
  border-bottom: 1px solid var(--color-line);
}
dl div:first-child {
  padding-top: 0;
}
dt {
  font-size: 0.875rem;
  color: var(--color-muted);
}
dd {
  color: var(--color-primary);
  margin-top: 4px;
  font-weight: 600;
}
.detail-copy {
  max-width: 720px;
  color: var(--color-secondary);
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.75;
}
section + section {
  margin-top: 40px;
  padding-top: 36px;
  border-top: 1px solid var(--color-line);
}
h2 {
  font-size: var(--project-size);
  letter-spacing: -0.03em;
  margin-bottom: 16px;
}
.phases li {
  position: relative;
  padding: 0 0 24px 24px;
  border-left: 1px solid var(--color-guide);
}
.phases li:last-child {
  border-color: transparent;
  padding-bottom: 0;
}
.phases li::before {
  content: '';
  position: absolute;
  top: 6px;
  left: -5px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-accent);
}
.phases h3 {
  font-size: 1.0625rem;
  margin-bottom: 6px;
}
@media (max-width: 767px) {
  .detail-body {
    grid-template-columns: 1fr;
    gap: 36px;
    padding-top: 20px;
  }
  dl div,
  dl div:first-child {
    display: grid;
    grid-template-columns: 32% 1fr;
    gap: 12px;
    padding-block: 12px;
  }
  dd {
    margin: 0;
  }
}
</style>
