<script setup>
import { testimonials } from '../data/school'
</script>

<template>
  <section v-if="testimonials.length" id="temoignages" class="section testi">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Témoignages</span>
        <h2 v-reveal>Ils font confiance à Halissa</h2>
        <p v-reveal>Parents et anciens élèves racontent leur expérience.</p>
      </div>
      <div class="testi-grid">
        <figure v-for="(t, i) in testimonials" :key="i" v-reveal class="testi-card">
          <blockquote>{{ t.text }}</blockquote>
          <figcaption>
            <span class="avatar">{{ t.name.charAt(0) }}</span>
            <span><strong>{{ t.name }}</strong><small>{{ t.role }}</small></span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>