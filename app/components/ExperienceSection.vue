<script setup lang="ts">
import { ArrowRight, ChevronDown } from '@lucide/vue'
import { categories } from '~/content/projects/model'
import { experience } from '~/content/portfolio'
</script>

<template>
  <section id="experience" class="section" aria-labelledby="experience-title">
    <div class="wrap">
      <h2 id="experience-title" class="text-center">Professional Experience</h2>
      <ol class="roles" aria-label="Experience by start date, most recent first">
        <li v-for="role in experience" :key="role.organization">
          <div class="role-marker" aria-hidden="true"></div>
          <div class="role-meta">
            <span>{{ role.dates }}</span>
            <strong>{{ role.organization }}</strong>
          </div>
          <h3>{{ role.title }}</h3>
          <p>{{ role.scope }}</p>
          <details v-if="role.responsibilities" class="role-details">
            <summary>Key responsibilities <ChevronDown :size="16" aria-hidden="true" /></summary>
            <p class="mt-3 font-semibold">{{ role.company }}</p>
            <ul class="mt-3 list-disc space-y-2 pl-5">
              <li v-for="task in role.responsibilities" :key="task">{{ task }}</li>
            </ul>
          </details>
          <NuxtLink
            v-if="role.productSlug"
            class="text-link mt-4"
            :to="'/projects/' + role.productSlug"
          >
            View product <ArrowRight :size="16" aria-hidden="true" />
          </NuxtLink>
          <NuxtLink
            v-if="role.projects"
            class="text-link mt-4"
            :to="{ path: '/projects', query: { category: role.projects } }"
          >
            {{ role.projects === 'dgos' ? 'DGOS projects' : categories[role.projects] }}
            <ArrowRight :size="16" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ol>
    </div>
  </section>
</template>
