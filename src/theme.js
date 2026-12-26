import { ref } from 'vue'

const KEY = 'csp-theme'
const stored = (() => { try { return localStorage.getItem(KEY) } catch { return null } })()

// Clair par défaut : le mode sombre s'active uniquement avec le bouton
export const theme = ref(stored === 'dark' ? 'dark' : 'light')

function apply(t, save) {
  document.documentElement.dataset.theme = t
  if (save) { try { localStorage.setItem(KEY, t) } catch {} }
}
apply(theme.value, false)

export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  apply(theme.value, true)
}