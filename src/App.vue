<script setup>
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeBand from './components/MarqueeBand.vue'
import FounderSection from './components/FounderSection.vue'
import CyclesSection from './components/CyclesSection.vue'
import AnthemSection from './components/AnthemSection.vue'
import ValuesSection from './components/ValuesSection.vue'
import JourneySection from './components/JourneySection.vue'
import GallerySection from './components/GallerySection.vue'
import NewsSection from './components/NewsSection.vue'
import AdmissionSection from './components/AdmissionSection.vue'
import SignupSection from './components/SignupSection.vue'
import ContactSection from './components/ContactSection.vue'
import AgrementsSection from './components/AgrementsSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import RecognitionSection from './components/RecognitionSection.vue'
import AppFooter from './components/AppFooter.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'
import { current } from './router'
</script>

<template>
  <AppHeader />
  <main :class="{ 'is-sub': current !== 'accueil' }">
    <template v-if="current === 'accueil'">
      <HeroSection />
      <MarqueeBand />
      <FounderSection />
      <CyclesSection />
      <AnthemSection />
      <ValuesSection />
      <JourneySection />
      <TestimonialsSection />
      <GallerySection />
      <NewsSection />
      <AdmissionSection />
      <SignupSection />
      <RecognitionSection />
      <AgrementsSection />
      <ContactSection />
    </template>
    <template v-else-if="current === 'ecole'">
      <FounderSection />
      <RecognitionSection />
      <AgrementsSection />
    </template>
    <CyclesSection v-else-if="current === 'cycles'" />
    <AnthemSection v-else-if="current === 'hymne'" />
    <GallerySection v-else-if="current === 'galerie'" />
    <NewsSection v-else-if="current === 'actualites'" />
    <AdmissionSection v-else-if="current === 'admission'" />
    <SignupSection v-else-if="current === 'inscription'" />
    <ContactSection v-else-if="current === 'contact'" />
  </main>
  <AppFooter />
  <WhatsAppButton />
</template>