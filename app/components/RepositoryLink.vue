<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

defineProps<{ href: string; title: string }>()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer" class="text-link min-h-8">
    View on GitHub
    <span class="sr-only"> {{ title }} (opens in a new tab)</span>
    <ArrowUpRight :size="16" aria-hidden="true" />
  </a>
</template>
