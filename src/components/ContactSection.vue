<script setup>
import { school } from '../data/school'
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="head center">
        <span v-reveal class="eyebrow">Contact</span>
        <h2 v-reveal>Nous sommes à votre écoute</h2>
      </div>
      <div class="contact-grid">
        <a v-reveal class="c-card c-map" :href="school.mapsUrl" target="_blank" rel="noopener" aria-label="Ouvrir l'adresse de l'école dans Google Maps">
          <div class="c-ico"><i class="fa-solid fa-location-dot"></i></div>
          <h4>Adresse</h4>
          <p>{{ school.address }}</p>
          <span class="c-link">Voir sur Google Maps <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
        </a>
        <div v-reveal class="c-card"><div class="c-ico"><i class="fa-solid fa-phone"></i></div><h4>Téléphone</h4><p>{{ school.phone }}</p></div>
        <div v-reveal class="c-card"><div class="c-ico"><i class="fa-solid fa-envelope"></i></div><h4>E-mail</h4><p>{{ school.email }}</p></div>
        <div v-reveal class="c-card"><div class="c-ico"><i class="fa-solid fa-clock"></i></div><h4>Horaires</h4><p>{{ school.hours }}</p></div>
      </div>
    </div>
  </section>
</template>