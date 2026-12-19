<script setup>
import { ref, computed, onMounted } from 'vue'
import { cycles, admission } from '../data/school'
import { form } from '../store'

const tab = ref(0)
const cycle = computed(() => cycles[tab.value])
const info = computed(() => admission.cycles[cycle.value.id])
const documents = computed(() => [...admission.commonDocs, ...info.value.docs])
const fmt = (n) => n.toLocaleString('fr-FR') + ' FCFA'

const hasPdf = ref(false)
onMounted(async () => {
  try {
    const r = await fetch(admission.pdf, { method: 'HEAD' })
    hasPdf.value = r.ok && (r.headers.get('content-type') || '').includes('pdf')
  } catch { hasPdf.value = false }
})
</script>

<template>
  <section id="admission" class="section admission">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Admission {{ admission.year }}</span>
        <h2 v-reveal>Pièces à fournir et frais de scolarité</h2>
        <p v-reveal>Choisissez le cycle de votre enfant pour connaître les documents à préparer et les frais à prévoir.</p>
      </div>

      <div v-reveal class="tabs">
        <button v-for="(c, i) in cycles" :key="c.id" :class="{ active: tab === i }" :style="{ '--tc': c.color }" @click="tab = i">
          <span class="dot"></span>{{ c.name }}
        </button>
      </div>

      <transition name="fade" mode="out-in">
        <div :key="cycle.id" class="adm-grid" :style="{ '--tc': cycle.color }">
          <div class="adm-card">
            <h3><span class="adm-ico"><i class="fa-solid fa-file-lines"></i></span>Pièces à fournir</h3>
            <ul class="doc-list"><li v-for="d in documents" :key="d">{{ d }}</li></ul>
          </div>

          <div class="adm-card">
            <h3><span class="adm-ico"><i class="fa-solid fa-money-bill-wave"></i></span>Frais de scolarité</h3>
            <div v-for="l in info.levels" :key="l.name" class="level">
              <div class="level-top"><span>{{ l.name }}</span><b>{{ fmt(l.fee) }}</b></div>
              <p v-if="l.full" class="level-full">Paiement intégral à l'inscription</p>
              <ul v-else class="steps">
                <li v-for="(s, i) in l.steps" :key="i"><small>{{ admission.stepLabels[i] }}</small><b>{{ fmt(s) }}</b></li>
              </ul>
            </div>
            <a href="#inscription" class="btn btn-navy block" @click="form.level = cycle.name">Pré-inscrire en {{ cycle.name }}</a>
          </div>
        </div>
      </transition>

      <div v-reveal class="canteen">
        <div class="canteen-head">
          <span class="adm-ico"><i class="fa-solid fa-utensils"></i></span>
          <div><h3>{{ admission.canteen.title }}</h3><p>{{ admission.canteen.text }}</p></div>
        </div>
        <ul class="canteen-list"><li v-for="c in admission.canteen.prices" :key="c.label"><span>{{ c.label }}</span><b>{{ c.amount }}</b></li></ul>
      </div>

      <div v-reveal class="notice"><span><i class="fa-solid fa-user-tie"></i></span><p>{{ admission.notice }}</p></div>

      <div v-if="hasPdf" class="adm-pdf"><a :href="admission.pdf" download class="btn btn-gold"><i class="fa-solid fa-download"></i> Télécharger la grille tarifaire (PDF)</a></div>

      <h3 v-reveal class="pay-title">Modalités de paiement</h3>
      <div class="pay-grid">
        <div v-for="p in admission.payment" :key="p.title" v-reveal class="pay-card">
          <div class="c-ico"><i :class="p.icon"></i></div><h4>{{ p.title }}</h4><p>{{ p.text }}</p>
        </div>
      </div>
      <p class="adm-note">{{ admission.note }}</p>
    </div>
  </section>
</template>