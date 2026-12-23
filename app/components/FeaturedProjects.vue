<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import { featuredProjects, projectLabel } from '~/content/projects'
import { categories } from '~/content/projects/model'

const [flagship, ...additional] = featuredProjects
</script>

<template>
  <section id="projects" class="section soft" aria-labelledby="projects-title">
    <div class="wrap">
      <div class="mb-10 flex flex-wrap items-center justify-between gap-5">
        <h2 id="projects-title">Featured Projects</h2>
        <NuxtLink to="/projects" class="text-link"
          >View all projects <ArrowRight :size="18" aria-hidden="true"
        /></NuxtLink>
      </div>
      <div class="featured-layout">
        <article v-if="flagship" :id="flagship.slug" class="flagship">
          <NuxtLink :to="'/projects/' + flagship.slug">
            <span
              >{{
                flagship.category === 'product' ? flagship.engagement : projectLabel(flagship)
              }}
              · {{ flagship.role || flagship.engagement }}</span
            >
            <h3>{{ flagship.title }}</h3>
            <p>{{ flagship.featuredSummary ?? flagship.overview }}</p>
            <span class="mt-8 inline-flex items-center gap-3"
              >View case study <ArrowRight :size="18" aria-hidden="true"
            /></span>
          </NuxtLink>
        </article>
        <div>
          <article
            v-for="project in additional"
            :id="project.slug"
            :key="project.id"
            class="featured-entry"
          >
            <NuxtLink :to="'/projects/' + project.slug">
              <div>
                <span>{{
                  project.category === 'enterprise'
                    ? projectLabel(project) + ' · ' + (project.role || project.engagement)
                    : categories[project.category]
                }}</span>
                <h3>{{ project.title }}</h3>
              </div>
              <ArrowUpRight :size="20" aria-hidden="true" />
            </NuxtLink>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#projects {
  padding-block: clamp(32px, 6svh, 64px);
}
@media (min-width: 860px) {
  #projects {
    display: grid;
    align-items: center;
    min-height: calc(100svh - var(--header-height));
    padding-block: 24px;
  }
}
.featured-layout {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: clamp(32px, 5vw, 72px);
}
.flagship a {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  height: 100%;
  background: var(--color-primary);
  color: var(--color-inverse);
  border-radius: var(--corner);
  padding: clamp(24px, 4vw, 56px);
  font-weight: 600;
}
.flagship a:hover {
  background: var(--color-secondary);
}
.flagship h3 {
  color: var(--color-inverse);
  font-size: clamp(1.8rem, 3.5vw, 3rem);
  line-height: 1.16;
  margin-block: 24px 16px;
  letter-spacing: -0.04em;
}
.flagship p,
.flagship span:first-child {
  color: var(--color-line);
  font-weight: 400;
}
.featured-entry {
  border-bottom: 1px solid var(--color-line);
}
.featured-entry a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding-block: 14px;
  color: var(--color-accent);
}
.featured-entry svg {
  flex-shrink: 0;
}
.featured-entry span,
.flagship span:first-child {
  font-size: 0.875rem;
  font-weight: 550;
}
.featured-entry h3 {
  font-size: clamp(1.375rem, 1.9vw, 1.875rem);
  letter-spacing: -0.04em;
  font-weight: 550;
  margin-top: 6px;
}
.featured-entry a:hover h3 {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (max-width: 859px) {
  .featured-layout {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
@media (min-width: 860px) and (max-height: 820px) {
  .featured-entry a {
    padding-block: clamp(6px, 4svh - 22px, 11px);
  }
}
</style>
