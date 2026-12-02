<template>
  <div class="w-full max-w-6xl space-y-16 px-4 pb-24 pt-24 sm:space-y-20 sm:px-6 sm:pt-28">
    <section class="grid scroll-mt-24 items-center gap-8 border-b border-slate-200 pb-12 sm:gap-14 sm:pb-16 lg:grid-cols-[1fr_1.4fr] dark:border-slate-800">
      <div class="flex justify-center">
        <div class="size-56 overflow-hidden rounded-full border-4 border-blue-600 sm:size-64 dark:border-red-500">
            <img class="size-full object-cover font-sans" src="/assets/images/lucas.png" alt="Portret van Lucas de Ruijter">
          </div>
      </div>
      <div class="text-center lg:text-left">
        <p class="mb-3 font-sans text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-red-300">Over mij</p>
        <h1 class="text-4xl font-bold leading-tight text-slate-950 sm:text-5xl dark:text-white">Hoi, ik ben Lucas<span class="text-blue-600 dark:text-red-400">.</span></h1>
        <h2 class="mt-3 text-xl font-semibold text-slate-600 sm:text-2xl dark:text-slate-300">Webontwikkelaar</h2>
        <p class="mx-auto mt-6 max-w-2xl font-sans text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300 lg:mx-0">
          Sinds jongs af aan heb ik veel interesse in de ICT-sector. Ik heb
          affiniteit met programmeren en ben oplossingsgericht ingesteld.
          Ik word beschreven als een echte doorzetter die houdt van uitdagend
          werk. Ik ben sterk gemotiveerd om innovatieve en functionele
          webapplicaties te ontwikkelen met een gehecht softwareteam.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <a class="flex size-12 items-center justify-center rounded-full border border-slate-200 bg-white text-xl text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-red-400 dark:hover:text-red-300" target="_blank" rel="noopener" href="https://github.com/lderuijter" aria-label="GitHub">
            <i class="fa-brands fa-github"></i>
          </a>
          <a class="flex size-12 items-center justify-center rounded-full border border-slate-200 bg-white text-xl text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-red-400 dark:hover:text-red-300" target="_blank" rel="noopener" href="https://www.linkedin.com/in/lucas-de-ruijter-61211a215/" aria-label="LinkedIn">
            <i class="fa-brands fa-linkedin"></i>
          </a>
          <span class="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 font-sans text-sm font-semibold text-blue-800 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-200">
            Scroll voor projecten
            <span aria-hidden="true" class="text-base">↓</span>
          </span>
        </div>
      </div>
    </section>

    <section id="uitgelichte-projecten" class="scroll-mt-24">
      <div class="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <p class="font-sans text-sm font-bold uppercase tracking-[0.2em] text-blue-700 dark:text-red-300">Uitgelicht</p>
          <h2 class="mt-2 text-3xl font-bold text-slate-950 dark:text-white">Projecten</h2>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900 max-sm:hidden">
          <div class="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
            <img class="size-full object-contain object-center font-sans" src="/assets/images/reyez.png" alt="Voorbeeld van Reyez" loading="lazy">
          </div>
          <p class="px-3 py-3 font-sans text-sm font-semibold text-slate-700 dark:text-slate-200">Reyez</p>
        </div>
        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900 max-sm:hidden">
          <div class="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
            <img class="size-full object-contain object-center font-sans" src="/assets/images/leanbatch.png" alt="Voorbeeld van Leanbatch" loading="lazy">
          </div>
          <p class="px-3 py-3 font-sans text-sm font-semibold text-slate-700 dark:text-slate-200">Leanbatch</p>
        </div>
        <RouterLink to="/projects" class="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-dashed border-blue-300 p-6 text-center dark:border-red-400/40 sm:min-h-72 sm:p-8">
          <span class="mb-4 flex size-12 items-center justify-center rounded-full bg-blue-600 text-2xl text-white dark:bg-red-500">↗</span>
          <span class="text-xl font-bold text-slate-900 dark:text-white">Bekijk alle projecten</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
