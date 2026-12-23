<script setup lang="ts">
import { profile } from '~/content/portfolio'
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap flex flex-wrap items-center justify-between gap-6 py-10">
      <small>© {{ year }} {{ profile.name }}</small>
      <a href="#main">Back to top ↑</a>
    </div>
  </footer>
</template>
