<script setup>
import { ref, computed, onMounted } from 'vue'
import SmartImg from './SmartImg.vue'

const items = ref([])
const opened = ref(null)

onMounted(async () => {
  try {
    const r = await fetch('/news.json')
    const data = await r.json()
    items.value = Array.isArray(data) ? data : []
  } catch { items.value = [] }
})

const sorted = computed(() =>
  [...items.value].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 6)
)
const fmt = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
</script>

<template>
  <section v-if="sorted.length" id="actualites" class="section news">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Actualités</span>
        <h2 v-reveal>La vie de l'école</h2>
      </div>
      <div class="news-grid">
        <article v-for="(n, i) in sorted" :key="n.title + n.date" v-reveal class="news-card">
          <SmartImg v-if="n.image" class="news-img" :src="n.image" :alt="n.title" :label="n.title" />
          <span class="tag" :style="{ background: n.color || '#1aa7e8' }">{{ n.tag }}</span>
          <span class="news-date">{{ fmt(n.date) }}</span>
          <h3>{{ n.title }}</h3>
          <p>{{ n.text }}</p>
          <div v-if="opened === i && n.content" class="news-full">{{ n.content }}</div>
          <button v-if="n.content" class="news-more" @click="opened = opened === i ? null : i">
            {{ opened === i ? 'Réduire' : 'Lire la suite' }} <i :class="opened === i ? 'fa-solid fa-arrow-up' : 'fa-solid fa-arrow-right'"></i>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>