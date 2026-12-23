<script setup lang="ts">
import { Layers, Server, CodeXml, MessagesSquare, Network, ClipboardList } from '@lucide/vue'
import { expertise } from '~/content/portfolio'

const icons = {
  analysis: ClipboardList,
  product: Layers,
  infrastructure: Server,
  architecture: Network,
  engineering: CodeXml,
  consulting: MessagesSquare,
}
</script>

<template>
  <section id="expertise" class="section soft" aria-labelledby="expertise-title">
    <div class="wrap">
      <h2 id="expertise-title">Core Expertise</h2>
      <div class="skills">
        <div v-for="area in expertise" :key="area.icon">
          <component :is="icons[area.icon]" :size="26" :stroke-width="1.6" aria-hidden="true" />
          <h3>{{ area.title }}</h3>
          <p>{{ area.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
