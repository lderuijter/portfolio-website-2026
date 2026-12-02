<script setup>
import { useTheme } from '../composables/useTheme'

const { isLight, setTheme } = useTheme()

// Checkbox aangevinkt = light, anders dark
function onChange(event) {
  setTheme(event.target.checked ? 'light' : 'dark')
}
</script>

<template>
  <div class="fixed left-24 top-7 max-[693px]:left-auto max-[693px]:right-4">
    <input
      id="theme-toggle"
      class="hidden"
      type="checkbox"
      :checked="isLight"
      @change="onChange"
    >
    <label
      for="theme-toggle"
      :aria-label="isLight ? 'Schakel naar donker thema' : 'Schakel naar licht thema'"
      class="relative inline-block h-7.5 w-15 cursor-pointer rounded-full"
      :class="isLight ? 'bg-blue-600' : 'bg-red-500'"
    >
      <span
        class="absolute left-0.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-white"
        :class="isLight ? 'translate-x-7' : ''"
      >
        <i
          class="fa-solid fa-moon absolute text-base text-[#1c1c1c] transition-[opacity,color] duration-300"
          :class="{ 'opacity-0': isLight }"
        ></i>
        <i
          class="fa-solid fa-sun absolute text-base text-[#f39c12] opacity-0 transition-[opacity,color] duration-300"
          :class="{ 'opacity-100': isLight }"
        ></i>
      </span>
    </label>
  </div>
</template>
