import { ref } from 'vue'

const KEY = 'csp-theme'
const stored = (() => { try { return localStorage.getItem(KEY) } catch { return null } })()
const initial = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

export const theme = ref(initial)

function apply(t) {
  document.documentElement.dataset.theme = t
  try { localStorage.setItem(KEY, t) } catch {}
}
apply(theme.value)

export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  apply(theme.value)
}