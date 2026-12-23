<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, GraduationCap } from '@lucide/vue'
import { highlights, profile } from '~/content/portfolio'

const [firstName, lastName] = profile.name.split(' ')
const [architect, analyst] = profile.headline.split(' | ')
</script>

<template>
  <section id="home" class="hero" aria-labelledby="name">
    <svg
      class="topology"
      viewBox="0 0 480 800"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M86 0v90l86 86h156l84 84h68M168 0v64l56 56h164l92 92M328 0v176l-90 90v90l60 60h182M480 340H348l-50 50v144l82 82h100M480 516H368l-94 94H136l-72 72v118M480 695H282l-76 76v29"
      />
      <path
        stroke-dasharray="3 7"
        d="M0 176h172M238 266H480M136 610V416h162M380 616v184M64 682h418"
      />
      <circle
        v-for="([x, y], i) in [
          [86, 90],
          [172, 176],
          [224, 120],
          [328, 176],
          [388, 120],
          [238, 266],
          [348, 340],
          [298, 416],
          [298, 534],
          [136, 610],
          [64, 682],
          [380, 616],
          [282, 695],
        ]"
        :key="i"
        :cx="x"
        :cy="y"
        r="4"
      />
    </svg>
    <div class="wrap hero-layout">
      <p class="eyebrow hero-eyebrow">PROFESSIONAL PORTFOLIO · 2026</p>
      <h1 id="name">
        {{ firstName }} <span>{{ lastName }}</span>
      </h1>
      <p class="headline">
        {{ architect }}<span class="divider"> | </span><span class="analyst">{{ analyst }}</span>
      </p>
      <div class="actions">
        <NuxtLink to="/approach" class="action secondary">
          How I Work <ArrowUpRight aria-hidden="true" />
        </NuxtLink>
        <a href="#projects" class="action primary"
          >Explore My Work <ArrowDownRight aria-hidden="true"
        /></a>
        <a v-if="profile.resume" :href="profile.resume" download class="action secondary">
          Download Resume <ArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
  <section aria-label="Career highlights">
    <ul class="wrap highlights">
      <li v-for="item in highlights" :key="item.label">
        <strong>{{ item.value }}</strong>
        <div>
          <span>{{ item.label }}</span>
          <p>{{ item.detail }}</p>
        </div>
      </li>
    </ul>
  </section>
  <section id="about" aria-labelledby="about-title">
    <div class="wrap split about-copy">
      <figure class="portrait">
        <img
          src="/rory-rinaldo.jpg"
          srcset="/rory-rinaldo-small.jpg 480w, /rory-rinaldo.jpg 944w"
          sizes="(max-width: 760px) 64vw, (max-width: 1280px) 32vw, 410px"
          width="944"
          height="1413"
          loading="lazy"
          :alt="profile.name"
        />
        <figcaption class="eyebrow mt-3">Rory Rinaldo · Indonesia</figcaption>
      </figure>
      <div>
        <h2 id="about-title">About Me</h2>
        <p>{{ profile.summary }}</p>
        <p>{{ profile.background }}</p>
        <div class="mt-7 flex items-start gap-4 border-t border-line pt-6">
          <GraduationCap class="shrink-0 text-accent" :size="26" aria-hidden="true" />
          <div>
            <h3 class="text-base font-semibold text-accent">Education</h3>
            <strong class="mt-2 block font-semibold text-primary">{{
              profile.education.degree
            }}</strong>
            <span class="mt-1 block text-secondary">{{ profile.education.institution }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
