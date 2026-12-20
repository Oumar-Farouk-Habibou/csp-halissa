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
import AppFooter from './components/AppFooter.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'
import RecognitionSection from './components/RecognitionSection.vue'
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <MarqueeBand />
    <FounderSection />
    <CyclesSection />
    <AnthemSection />
    <ValuesSection />
    <JourneySection />
    <GallerySection />
    <NewsSection />
    <RecognitionSection />
    <AdmissionSection />
    <SignupSection />
    <AgrementsSection />
    <ContactSection />
  </main>
  <AppFooter />
  <WhatsAppButton />
</template>