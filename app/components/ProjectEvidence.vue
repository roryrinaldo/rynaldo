<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { Evidence } from '~/content/projects/evidence'
import { projects } from '~/content/projects'
const props = defineProps<{ items: Evidence[]; linkProjects?: boolean }>()
const rows = computed(() =>
  props.items.map((item) => {
    const project = projects.find((p) => p.slug === item.project)
    if (!project) throw new Error('Unknown project for ' + item.id)
    return { item, project }
  }),
)
</script>
<template>
  <dl class="my-4">
    <div
      v-for="{ item, project } in rows"
      :key="item.id"
      :id="linkProjects ? undefined : item.id"
      class="evidence-row"
    >
      <dt>
        <span class="mb-1 block text-sm font-normal text-accent">{{ item.category }}</span
        >{{ item.title }}
      </dt>
      <dd>
        <p>{{ item.purpose }}</p>
        <NuxtLink
          v-if="linkProjects"
          class="text-link mt-2 text-sm"
          :to="'/projects/' + project.slug + '#' + item.id"
          >{{ project.title }} <ArrowRight class="shrink-0" :size="16" aria-hidden="true"
        /></NuxtLink>
        <ExpandableFigure v-else-if="item.preview?.status === 'approved'" :label="item.title"
          ><img :src="item.preview.src" :alt="item.preview.alt" loading="lazy" class="mx-auto"
        /></ExpandableFigure>
        <a
          v-if="!linkProjects && item.download?.status === 'approved'"
          :href="item.download.src"
          class="text-link mt-2"
          download
          >Download {{ item.title }}</a
        >
      </dd>
    </div>
  </dl>
</template>
<style scoped>
.evidence-row {
  display: grid;
  grid-template-columns: 34% minmax(0, 1fr);
  gap: 6%;
  padding-block: 18px;
  border-top: 1px solid var(--color-line);
  scroll-margin-top: 24px;
}
dt {
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1.45;
}
@media (max-width: 639px) {
  .evidence-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
</style>
