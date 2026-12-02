<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="fixed bottom-5 right-5 cursor-default rounded-full border border-slate-200 bg-white/80 px-5 py-2.5 font-sans text-xs font-medium text-slate-600 shadow-lg shadow-slate-900/5 backdrop-blur max-[993px]:hidden dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-400 dark:shadow-black/20">
    <p>&copy; {{ year }} Lucas de Ruijter</p>
  </footer>
</template>
