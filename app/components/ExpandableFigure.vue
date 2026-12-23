<script setup lang="ts">
import { Maximize2, X } from '@lucide/vue'
defineProps<{ label: string }>()
const viewer = ref<HTMLDialogElement>()
</script>
<template>
  <figure>
    <slot />
    <figcaption class="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-accent">
      {{ label }}
      <button class="text-link" type="button" aria-haspopup="dialog" @click="viewer?.showModal()">
        <Maximize2 :size="16" aria-hidden="true" />View full screen
      </button>
    </figcaption>
    <dialog
      ref="viewer"
      :aria-label="label"
      class="m-auto h-dvh max-h-none w-full max-w-none bg-surface text-primary"
    >
      <div
        class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface p-5 text-sm"
      >
        {{ label }}
        <button type="button" autofocus class="text-link" @click="viewer?.close()">
          <X :size="18" aria-hidden="true" />Close
        </button>
      </div>
      <div class="grid min-h-[80dvh] items-center p-6 md:p-12"><slot /></div>
    </dialog>
  </figure>
</template>
<style scoped>
:global(body:has(dialog[open])) {
  overflow: hidden;
}
</style>
