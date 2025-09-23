<script setup>
import { Analytics } from '@vercel/analytics/vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import CookieConsent from './components/CookieConsent.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen font-display bg-background-light dark:bg-background-dark text-zinc-200">
    <AppHeader />
    <div class="flex-grow">
      <router-view />
    </div>
    <AppFooter />
    <CookieConsent />
    <Analytics />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

.bg-betta-image {
  background-image: url('https://images.unsplash.com/photo-1522383225653-ed11118ca596?q=80&w=3774&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
  filter: grayscale(100%);
}
</style>
