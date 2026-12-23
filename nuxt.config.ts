import tailwindcss from '@tailwindcss/vite'

import { projects } from './app/content/projects'

export default defineNuxtConfig({
  routeRules: {
    '/projects/project-plus': { redirect: '/projects/project-management-system' },
  },
  nitro: {
    prerender: {
      routes: ['/approach', '/projects', ...projects.map((project) => '/projects/' + project.slug)],
    },
  },
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['@fontsource-variable/inter/index.css', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    },
  },
})
