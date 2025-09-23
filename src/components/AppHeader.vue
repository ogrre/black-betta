<template>
  <header class="fixed top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-primary/90 backdrop-blur-sm border-b border-zinc-600/20">
    <router-link class="flex items-center gap-2" to="/">
      <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13.25 15.5C10.93 15.5 9.81 14.53 9.06 13.68C8.95 13.56 8.94 13.38 9.04 13.25C9.7 12.5 11.23 11.13 13.31 11.13C14.15 11.13 14.88 11.45 15.41 11.98C15.93 12.51 16.25 13.24 16.25 14.08C16.25 14.85 15.8 15.5 14.94 15.5C14.55 15.5 14.13 15.35 13.78 15.1C13.56 14.95 13.28 14.95 13.06 15.1C12.84 15.25 12.7 15.51 12.75 15.79C12.83 16.27 13.25 17 14.94 17C16.94 17 18.25 15.61 18.25 14.08C18.25 12.48 17.1 10.95 15.65 9.87C14.56 9.05 13.12 8.5 11.75 8.5C9.43 8.5 7.75 9.94 7.75 11.92C7.75 12.85 8.24 13.74 9.1 14.54C10.02 15.4 11.41 16.5 13.25 16.5C13.52 16.5 13.75 16.28 13.75 16C13.75 15.72 13.52 15.5 13.25 15.5Z" fill="currentColor"></path>
      </svg>
      <span class="text-xs font-bold uppercase tracking-widest">Black Betta</span>
    </router-link>
    <nav class="flex items-center gap-6">
      <a
        class="text-xs font-normal text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
        @click="scrollToSection('about')"
      >
        {{ $t('navigation.about') }}
      </a>
      <a
        class="text-xs font-normal text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
        @click="scrollToSection('services')"
      >
        {{ $t('navigation.services') }}
      </a>
      <a
        class="text-xs font-normal text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
        @click="scrollToSection('portfolio')"
      >
        {{ $t('navigation.portfolio') }}
      </a>
      <a
        class="text-xs font-normal text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
        @click="scrollToSection('contact')"
      >
        {{ $t('navigation.contact') }}
      </a>
      <LanguageSwitcher />
    </nav>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import LanguageSwitcher from './LanguageSwitcher.vue'

const router = useRouter()

const scrollToSection = (sectionId) => {
  // Si on n'est pas sur la page d'accueil, navigue vers la home d'abord
  if (router.currentRoute.value.name !== 'home') {
    router.push('/').then(() => {
      // Attendre que la navigation soit terminée avant de scroller
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    })
  } else {
    // Si on est déjà sur la home, scroll directement
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>