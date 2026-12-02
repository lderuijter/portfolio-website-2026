<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)

// Menu sluiten na het navigeren naar een andere pagina
watch(() => route.fullPath, () => {
  open.value = false
})
</script>

<template>
  <div class="fixed left-0 top-0 z-30 flex flex-col items-start p-5">
    <button
      class="flex size-12 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white/90 shadow-lg shadow-slate-900/10 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/10 dark:bg-slate-900/90 dark:hover:bg-slate-800"
      type="button"
      :aria-label="open ? 'Menu sluiten' : 'Menu openen'"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="h-0.5 w-5 rounded-full bg-slate-800 dark:bg-slate-100"></span>
      <span class="h-0.5 w-5 rounded-full bg-slate-800 dark:bg-slate-100"></span>
      <span class="h-0.5 w-5 rounded-full bg-slate-800 dark:bg-slate-100"></span>
    </button>

    <div
      v-if="open"
      class="mt-3 flex min-w-36 flex-col gap-1 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur dark:border-white/10 dark:bg-slate-900/95"
      :inert="!open"
    >
      <RouterLink
        to="/"
        exact-active-class="active"
        class="rounded-xl px-4 py-2 font-sans text-sm font-semibold text-slate-700 no-underline transition-colors hover:bg-blue-50 hover:text-blue-700 [&.active]:bg-blue-100 [&.active]:text-blue-800 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white dark:[&.active]:bg-white/10 dark:[&.active]:text-white"
      >Start</RouterLink>
      <RouterLink
        to="/projects"
        exact-active-class="active"
        class="rounded-xl px-4 py-2 font-sans text-sm font-semibold text-slate-700 no-underline transition-colors hover:bg-blue-50 hover:text-blue-700 [&.active]:bg-blue-100 [&.active]:text-blue-800 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white dark:[&.active]:bg-white/10 dark:[&.active]:text-white"
      >Projecten</RouterLink>
      <a
        target="_blank"
        rel="noopener"
        href="/assets/resume/CV_2026_Lucas_de_Ruijter.pdf"
        class="rounded-xl px-4 py-2 font-sans text-sm font-semibold text-slate-700 no-underline transition-colors hover:bg-blue-50 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
      >Mijn cv</a>
    </div>
  </div>
</template>
