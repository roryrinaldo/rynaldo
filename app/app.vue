<script setup lang="ts">
if (import.meta.client && window.location.hostname === 'rynaldo-dev.vercel.app') {
  useHead({ script: [{ src: '/_vercel/insights/script.js', defer: true }] })
}
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
