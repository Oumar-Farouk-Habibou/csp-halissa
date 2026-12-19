<script setup>
import { agrements } from '../data/school'
</script>

<template>
  <section id="agrements" class="section agr">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Reconnaissance officielle</span>
        <h2 v-reveal>Un établissement agréé</h2>
      </div>
      <div class="agr-grid">
        <div v-for="a in agrements" :key="a.cycle" v-reveal class="agr-card" :style="{ '--tc': a.color }">
          <h3><i class="fa-solid fa-landmark"></i> {{ a.cycle }}</h3>
          <div v-for="i in a.items" :key="i.label" class="agr-item">
            <span class="agr-label">{{ i.label }}</span>
            <code>N° {{ i.ref }}</code>
            <small>du {{ i.date }}</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>