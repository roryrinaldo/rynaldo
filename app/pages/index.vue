<script setup lang="ts">
import { ArrowUpRight, Mail } from '@lucide/vue'
import { profile } from '~/content/portfolio'

usePortfolioMeta(`${profile.name} — ${profile.headline}`, profile.metaDescription)
</script>

<template>
  <HomeIntro />
  <ExpertiseSection />
  <ExperienceSection />
  <FeaturedProjects />
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="wrap split">
      <div>
        <h2 id="contact-title">Let's Connect.</h2>
        <p>{{ profile.contact }}</p>
      </div>
      <div class="contact-links">
        <a :href="'mailto:' + profile.email"><Mail aria-hidden="true" />{{ profile.email }}</a>
        <div class="flex gap-8">
          <a :href="profile.linkedin">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
          <a :href="profile.github">GitHub <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
</template>
