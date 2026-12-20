<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SmartImg from './SmartImg.vue'
import LightboxView from './LightboxView.vue'
import { recognitions } from '../data/school'

const current = ref(null)
const step = (d) => { current.value = (current.value + d + recognitions.length) % recognitions.length }
const onKey = (e) => {
  if (current.value === null) return
  if (e.key === 'Escape') current.value = null
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section id="reconnaissances" class="section recog">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Ils reconnaissent notre travail</span>
        <h2 v-reveal>Distinctions et témoignages officiels</h2>
      </div>
      <div class="recog-grid">
        <article v-for="(r, i) in recognitions" :key="r.src" v-reveal class="recog-card">
          <button class="recog-img" type="button" :aria-label="'Agrandir : ' + r.title" @click="current = i">
            <SmartImg :src="r.src" :alt="r.caption" :label="r.caption" />
            <span class="recog-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
          </button>
          <div class="recog-body">
            <small>{{ r.date }} · {{ r.from }}</small>
            <h3>{{ r.title }}</h3>
            <p>« {{ r.quote }} »</p>
            <em v-if="r.signed">— {{ r.signed }}</em>
          </div>
        </article>
      </div>
    </div>
    <LightboxView :item="current === null ? null : recognitions[current]" @close="current = null" @step="step" />
  </section>
</template>