<script setup>
import { theme, toggleTheme } from '../theme'
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    :aria-label="theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'"
    :title="theme === 'dark' ? 'Mode clair' : 'Mode sombre'"
    @click="toggleTheme"
  >
    <i :class="theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"></i>
  </button>
</template>