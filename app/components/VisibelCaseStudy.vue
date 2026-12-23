<script setup lang="ts">
import { contributions } from '~/content/projects/visibel'
import { artifactsFor } from '~/content/artifacts'
import { approach } from '~/content/approach'

const artifacts = artifactsFor('visibel-ai')
</script>
<template>
  <section class="mt-10 border-t border-line pt-9">
    <h2 class="mb-5 text-[length:var(--project-size)] tracking-tight">My contributions</h2>
    <ul class="space-y-5">
      <li v-for="item in contributions" :id="item.id" :key="item.id" class="scroll-mt-6">
        <h3 class="mb-1 text-base">{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </li>
    </ul>
    <section v-if="artifacts.length">
      <h2>Selected artifacts</h2>
      <article
        v-for="item in artifacts"
        :id="item.id"
        :key="item.id"
        class="space-y-4 border-t border-line py-6"
      >
        <p class="eyebrow">{{ item.type }} · {{ item.representation }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.contribution }} {{ item.purpose }}</p>
        <ExpandableFigure v-if="item.preview?.status === 'approved'" :label="item.title"
          ><img :src="item.preview.src" :alt="item.preview.alt" loading="lazy" class="mx-auto"
        /></ExpandableFigure>
        <div class="flex flex-wrap gap-5">
          <NuxtLink
            v-for="stage in approach.stages.filter((s) => item.stages.includes(s.id))"
            :key="stage.id"
            class="text-link"
            :to="'/approach#' + stage.id"
            >{{ stage.title }}</NuxtLink
          >
          <a
            v-if="item.download?.status === 'approved'"
            class="text-link"
            :href="item.download.src"
            download
            >Download {{ item.title }}</a
          >
        </div>
      </article>
    </section>
  </section>
</template>
