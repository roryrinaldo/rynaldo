<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { profile } from '~/content/portfolio'

const open = ref(false)
const toggle = useTemplateRef('toggle')
const route = useRoute()
const links = [
  { label: 'About', href: '/#about' },
  { label: 'How I Work', href: '/approach' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/#contact' },
]

function closeMenu() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}

function onFocusOut(event: FocusEvent) {
  if (
    event.currentTarget instanceof HTMLElement &&
    !event.currentTarget.contains(event.relatedTarget as Node | null)
  ) {
    open.value = false
  }
}
</script>

<template>
  <header class="site-header" @keydown.esc="closeMenu" @focusout="onFocusOut">
    <nav id="navigation" class="wrap flex items-center justify-between" aria-label="Main">
      <NuxtLink to="/" class="wordmark" :aria-label="profile.name + ' home'" @click="open = false">
        {{ profile.name }}<span>.</span>
      </NuxtLink>
      <button
        ref="toggle"
        class="grid size-11 place-items-center sm:hidden"
        type="button"
        aria-controls="nav-links"
        :aria-expanded="open"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <component :is="open ? X : Menu" aria-hidden="true" />
      </button>
      <div id="nav-links" class="nav-links" :class="{ expanded: open }">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          :aria-current="route.path === link.href ? 'page' : undefined"
          @click="open = false"
          >{{ link.label }}</a
        >
      </div>
    </nav>
  </header>
</template>
