<script setup>
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import LogoBadge from './components/LogoBadge.vue'
import ThemeSlider from './components/ThemeSlider.vue'
import FooterBar from './components/FooterBar.vue'

const route = useRoute()
</script>

<template>
  <main class="flex min-h-screen w-full flex-col items-center bg-slate-50 font-[Lobster_Two,sans-serif] text-slate-950 dark:bg-slate-950 dark:text-slate-50">
    <NavBar />
    <LogoBadge />
    <RouterView />
    <ThemeSlider v-if="route.name !== 'not-found'" />
    <FooterBar />
  </main>
</template>

<style>
@import "tailwindcss";

@custom-variant dark (&:where(body.dark, body.dark *));
@custom-variant light (&:where(html.light, html.light *));
</style>
