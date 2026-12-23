<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { domains, studies } from '~/content/projects/dgos'
import { projects, projectLabel } from '~/content/projects'
import { categories, consultingIntroduction, type Category } from '~/content/projects/model'

usePortfolioMeta(
  'Projects — Rory Rinaldo',
  'Explore enterprise projects, solution consulting, product development, freelance work and other software projects by Rory Rinaldo.',
)

const route = useRoute()
const groups = (Object.keys(categories) as Category[]).map((key) => ({
  key,
  label: categories[key],
  items: projects.filter((project) => project.category === key),
}))
const dgosGroups = domains.map(({ key, label, slugs }) => ({
  key,
  label,
  items: slugs.map((slug) => {
    const project = projects.find((item) => item.slug === slug)
    if (!project) throw new Error('Unknown DGOS project ' + slug)
    return project
  }),
}))
const filters = [
  { key: 'all', label: 'All', count: projects.length },
  ...groups.map(({ key, label, items }) => ({ key, label, count: items.length })),
  {
    key: 'dgos',
    label: 'DGOS',
    count: dgosGroups.reduce((sum, group) => sum + group.items.length, 0),
  },
]

function categoryLocation(key: string) {
  return { path: '/projects', query: key === 'all' ? {} : { category: key } }
}

function selectCategory(event: Event) {
  const select = event.target as HTMLSelectElement
  return navigateTo(categoryLocation(select.value))
}

// Static HTML contains the full catalog. Read query filters after hydration.
const selected = ref('all')
function syncCategory() {
  selected.value = filters.find(({ key }) => key === route.query.category)?.key ?? 'all'
}
onMounted(syncCategory)
watch(() => route.query.category, syncCategory)
const visibleGroups = computed(() =>
  selected.value === 'dgos'
    ? dgosGroups
    : groups.filter(({ key }) => selected.value === 'all' || selected.value === key),
)
</script>

<template>
  <div class="wrap catalog">
    <p class="eyebrow mb-4">Project archive / {{ projects.length }} entries</p>
    <h1>Projects</h1>
    <select
      class="category-select"
      aria-label="Project category"
      :value="selected"
      @change="selectCategory"
    >
      <option v-for="filter in filters" :key="filter.key" :value="filter.key">
        {{ filter.label }} ({{ filter.count }})
      </option>
    </select>
    <nav class="filters" aria-label="Project categories">
      <NuxtLink
        v-for="filter in filters"
        :key="filter.key"
        :to="categoryLocation(filter.key)"
        :aria-current="selected === filter.key ? 'true' : undefined"
      >
        {{ filter.label }} <span>{{ filter.count }}</span>
      </NuxtLink>
    </nav>
    <div aria-live="polite" class="sr-only">
      {{ visibleGroups.reduce((sum, group) => sum + group.items.length, 0) }} projects shown
    </div>
    <section v-for="group in visibleGroups" :key="group.key" :aria-labelledby="group.key">
      <h2 :id="group.key">{{ group.label }}</h2>
      <p v-if="group.key === 'consulting'" class="mt-4 max-w-3xl">{{ consultingIntroduction }}</p>
      <div class="mt-7 border-t border-line">
        <article v-for="project in group.items" :key="project.id">
          <div>
            <NuxtLink class="catalog-row" :to="'/projects/' + project.slug">
              <span
                >{{ projectLabel(project)
                }}<template v-if="studies[project.slug]">
                  · {{ studies[project.slug]?.status }}</template
                ><template v-else-if="project.category === 'enterprise' && project.year">
                  · {{ project.engagement }}</template
                ></span
              >
              <h3>{{ project.title }}</h3>
            </NuxtLink>
          </div>
          <p>{{ project.overview }}</p>
          <ArrowUpRight :size="20" aria-hidden="true" />
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.catalog {
  padding-block: var(--section-space);
}
.category-select {
  display: none;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 40px;
}
.filters a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 550;
  font-size: 0.9375rem;
  padding: 10px 12px;
  border-radius: var(--corner);
  border: 1px solid var(--color-line);
  color: var(--color-primary);
}
.filters a:hover {
  background: var(--color-background);
  border-color: var(--color-accent);
}
.filters a[aria-current] {
  color: var(--color-inverse);
  background: var(--color-primary);
  border-color: var(--color-primary);
}
.filters span {
  font-size: 0.8125rem;
  opacity: 0.85;
}
section {
  margin-top: clamp(48px, 5vw, 80px);
}
h2 {
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
}
article {
  position: relative;
  display: grid;
  align-items: center;
  grid-template-columns: 41% 1fr auto;
  gap: 4%;
  padding-block: 26px;
  border-bottom: 1px solid var(--color-line);
  color: var(--color-accent);
}
.catalog-row {
  display: block;
}
.catalog-row::after {
  content: '';
  position: absolute;
  inset: 0;
}
article:hover {
  background: var(--color-background);
}
.catalog-row:hover h3 {
  color: var(--color-accent);
}
.catalog-row span {
  font-size: 0.875rem;
  font-weight: 550;
}
.catalog-row h3 {
  font-size: var(--project-size);
  letter-spacing: -0.04em;
  font-weight: 550;
  line-height: 1.18;
  overflow-wrap: anywhere;
  margin-top: 8px;
}
article p {
  font-size: 0.9625rem;
}
@media (max-width: 767px) {
  .filters {
    display: none;
  }
  .category-select {
    display: block;
    width: 100%;
    margin-top: 24px;
    border: 1px solid var(--color-muted);
    border-radius: var(--corner);
    background: var(--color-surface);
    color: var(--color-primary);
    padding: 12px;
    font-weight: 550;
  }
  article {
    grid-template-columns: 1fr auto;
    gap: 12px;
  }
  article > svg {
    grid-row: 1;
    grid-column: 2;
  }
  article p {
    grid-column: 1 / -1;
  }
}
</style>
