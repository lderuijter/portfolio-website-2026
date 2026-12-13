<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import data from '../data/projects.json'

/** @type {{ id: number|string, title: string, description: string, image?: string, skills?: string[] }[]} */
const projects = data

const MAX_LENGTH = 100
const DEFAULT_IMAGE = '/assets/images/default.png'
const visibleSkillCount = 3

// isOpen bepaalt of de modal zichtbaar is, modalProject blijft staan tijdens het wegfaden
const isOpen = ref(false)
const modalProject = ref(null)
const expandedSkillProjects = ref(new Set())

function openModal(project) {
  modalProject.value = project
  isOpen.value = true
}

function closeModal() {
  isOpen.value = false
}

// Modal sluiten met Escape
function onKey(event) {
  if (event.key === 'Escape') {
    closeModal()
  }
}

// Knipt af op een woord en zet er "…" achter
function truncateOnWord(text, maxLength = MAX_LENGTH) {
  if (text.length <= maxLength) {
    return text
  }

  let truncated = text.slice(0, maxLength)

  // Zit het afkappunt midden in een woord? Ga dan terug naar de laatste spatie
  if (!/\s/.test(text[maxLength])) {
    const lastSpace = truncated.lastIndexOf(' ')
    if (lastSpace !== -1) {
      truncated = truncated.slice(0, lastSpace)
    }
  }

  // Losse leestekens aan het eind weghalen voor de puntjes
  return truncated.replace(/[\s,.;:!?-]+$/, '') + '…'
}

function visibleSkills(project) {
  const skills = project.skills ?? []
  return expandedSkillProjects.value.has(project.id) ? skills : skills.slice(0, visibleSkillCount)
}

function toggleSkills(projectId) {
  const expanded = new Set(expandedSkillProjects.value)
  if (expanded.has(projectId)) {
    expanded.delete(projectId)
  } else {
    expanded.add(projectId)
  }
  expandedSkillProjects.value = expanded
}

// Niet meer scrollen zolang de modal open is
watch(isOpen, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="w-full max-w-6xl px-4 pb-24 pt-24 sm:px-6 sm:pt-28">
    <header class="mb-8 scroll-mt-24 text-center sm:mb-10 sm:text-left">
      <p class="font-sans text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-red-300">Wat ik heb gemaakt</p>
      <h1 class="mt-2 text-4xl font-bold text-slate-950 sm:text-5xl dark:text-white">Projecten<span class="text-blue-600 dark:text-red-400">.</span></h1>
      <p class="mt-4 max-w-2xl font-sans leading-7 text-slate-600 dark:text-slate-300">Van schoolprojecten tot stages: een selectie van mijn werk.</p>
    </header>

    <div v-if="projects.length === 0">
      <p class="mb-2.5 text-center font-sans text-red-600">Geen projecten gevonden!</p>
    </div>

    <div class="grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      <article v-for="project in projects" :key="project.id" class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div class="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
          <img
              class="size-full object-contain font-sans"
              loading="lazy"
              :src="project.image || DEFAULT_IMAGE"
              :alt="project.image ? project.title : 'Standaard projectafbeelding'"
          >
        </div>

        <div class="p-3 font-sans text-slate-700 dark:text-slate-300">
          <div class="mb-4 mt-2.5 text-xl font-bold text-slate-950 dark:text-white">
            <h2>{{ project.title }}</h2>
          </div>

          <div class="text-sm leading-6">
            <div class="whitespace-pre-line">
              <span>{{ truncateOnWord(project.description) }}</span>
            </div>
            <button
                v-if="project.description.length > MAX_LENGTH"
                class="mx-auto mt-3 block w-fit cursor-pointer rounded-lg border-0 bg-blue-600 px-4 py-2 font-sans text-sm font-semibold text-white hover:bg-blue-700 dark:bg-red-500 dark:hover:bg-red-400"
                type="button"
                @click="openModal(project)"
            >
              Lees meer
            </button>
          </div>

          <div class="mt-4 flex w-full flex-col items-center gap-3">
            <div v-if="!project.skills || project.skills.length === 0">
              <p class="mb-2.5 text-center font-sans text-red-600">Geen skills geselecteerd!</p>
            </div>
            <ul v-else class="flex flex-wrap justify-center gap-2">
              <li
                  v-for="skill in visibleSkills(project)"
                  :key="skill"
                  class="rounded-full bg-blue-500 px-3 py-1.5 font-sans text-xs font-semibold text-white dark:bg-rose-500"
              >
                {{ skill }}
              </li>
            </ul>
            <button
                v-if="project.skills?.length > visibleSkillCount"
                type="button"
                class="cursor-pointer font-sans text-xs font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-rose-300"
                :aria-expanded="expandedSkillProjects.has(project.id)"
                @click="toggleSkills(project.id)"
            >
              {{ expandedSkillProjects.has(project.id) ? 'Minder tonen' : `Toon ${project.skills.length - visibleSkillCount} meer` }}
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>

  <div
      v-if="isOpen"
      class="fixed inset-0 z-[5] overflow-y-auto bg-slate-950/60 p-4"
      @click="closeModal"
  ></div>
  <div
      v-if="isOpen"
      class="fixed left-1/2 top-1/2 z-10 flex h-fit max-h-[90vh] w-[min(90%,50vh)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center overflow-auto rounded-2xl border border-slate-200 bg-white p-6 text-center font-sans text-slate-700 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
      role="dialog"
      aria-modal="true"
  >
    <span class="whitespace-pre-line wrap-anywhere">{{ modalProject?.description }}</span>
    <button
        class="mt-5 w-fit cursor-pointer rounded-lg border-0 bg-blue-600 px-5 py-2.5 font-sans text-sm font-semibold text-white hover:bg-blue-700 dark:bg-red-500 dark:hover:bg-red-400"
        type="button"
        @click="closeModal"
    >Lees minder</button>
  </div>
</template>