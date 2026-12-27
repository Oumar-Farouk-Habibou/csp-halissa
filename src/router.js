import { ref } from 'vue'

/* Une « page » = un ou plusieurs blocs affichés ensemble. Le lien (#hymne, #contact…) choisit la page. */
export const pages = ['accueil', 'ecole', 'cycles', 'hymne', 'galerie', 'actualites', 'admission', 'inscription', 'contact']

const read = () => {
  const id = decodeURIComponent(location.hash.replace('#', ''))
  return pages.includes(id) ? id : 'accueil'
}

export const current = ref(read())

window.addEventListener('hashchange', () => {
  current.value = read()
  window.scrollTo({ top: 0, behavior: 'instant' })
})