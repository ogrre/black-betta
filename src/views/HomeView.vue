<template>
  <main>
    <!-- Hero Section -->
    <div class="relative w-full h-screen bg-bottom bg-no-repeat bg-cover bg-betta-image">
      <div class="absolute inset-0 bg-primary/80"></div>
      <div class="relative flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 class="text-xl font-input-serif tracking-widest uppercase md:text-3xl text-zinc-200">{{ $t('hero.title') }}</h1>
        <p class="mt-4 text-xs font-light max-w-xs md:max-w-md text-zinc-400">
          {{ $t('hero.subtitle') }}
        </p>
      </div>
    </div>

    <!-- About Section -->
    <div class="py-16 md:py-24 border-b border-white/10" id="about">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-input-serif text-center mb-8 uppercase tracking-widest text-zinc-200">{{ $t('about.title') }}</h2>
        <p class="text-center max-w-2xl mx-auto text-zinc-400 text-xs leading-relaxed">
          {{ $t('about.description') }}
        </p>
      </div>
    </div>

    <!-- Services Section -->
    <div class="py-16 md:py-24 bg-primary border-b border-white/10" id="services">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-input-serif text-center mb-12 uppercase tracking-widest text-zinc-200">{{ $t('services.title') }}</h2>
        <div class="grid md:grid-cols-3 gap-8 text-center">
          <div
            v-for="service in services"
            :key="service.id"
            class="border border-zinc-600/20 p-6"
          >
            <div class="text-2xl mb-4">{{ service.icon }}</div>
            <h3 class="text-lg font-input-serif mb-2 uppercase tracking-wider text-zinc-200">{{ $t(`services.${service.key}.title`) }}</h3>
            <p class="text-zinc-400 text-xs leading-relaxed">
              {{ $t(`services.${service.key}.description`) }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Portfolio Section -->
    <div class="py-16 md:py-24 border-b border-white/10" id="portfolio">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-input-serif text-center mb-12 uppercase tracking-widest text-zinc-200">{{ $t('portfolio.title') }}</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-600/20">
          <div
            v-for="project in projects"
            :key="project.id"
            class="bg-primary p-1"
          >
            <img
              :alt="$t(project.alt)"
              class=""
              :src="project.image"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Section -->
    <div class="py-16 md:py-24 bg-primary" id="contact">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-input-serif text-center mb-8 uppercase tracking-widest text-zinc-200">{{ $t('contact.title') }}</h2>

        <!-- Success Message -->
        <div
          v-if="successMessage"
          class="max-w-xl mx-auto mb-6 p-4 border border-green-500/50 bg-green-500/10 text-green-400 text-xs text-center uppercase tracking-wider"
        >
          {{ successMessage }}
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="max-w-xl mx-auto mb-6 p-4 border border-red-500/50 bg-red-500/10 text-red-400 text-xs text-center uppercase tracking-wider"
        >
          {{ errorMessage }}
        </div>

        <form class="max-w-xl mx-auto" @submit.prevent="submitForm">
          <div class="mb-4">
            <label class="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wider" for="home-name">{{ $t('contact.form.name') }}</label>
            <input
              v-model="form.name"
              :disabled="isLoading"
              class="w-full bg-transparent border border-zinc-600/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-zinc-600 disabled:opacity-50"
              id="home-name"
              type="text"
              required
            />
          </div>
          <div class="mb-4">
            <label class="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wider" for="home-email">{{ $t('contact.form.email') }}</label>
            <input
              v-model="form.email"
              :disabled="isLoading"
              class="w-full bg-transparent border border-zinc-600/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-zinc-600 disabled:opacity-50"
              id="home-email"
              type="email"
              required
            />
          </div>
          <div class="mb-4">
            <label class="block text-xs font-medium text-zinc-400 mb-2 uppercase tracking-wider" for="home-message">{{ $t('contact.form.message') }}</label>
            <textarea
              v-model="form.message"
              :disabled="isLoading"
              class="w-full bg-transparent border border-zinc-600/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-zinc-600 disabled:opacity-50"
              id="home-message"
              rows="4"
              required
            ></textarea>
          </div>

          <!-- Captcha (Production/Preview only) -->
          <div v-if="!isDevelopment" class="mb-6 flex justify-center">
            <TurnstileWidget
              ref="turnstileRef"
              :sitekey="turnstileSiteKey"
              theme="dark"
              @success="onTurnstileSuccess"
              @error="onTurnstileError"
            />
          </div>

          <div class="text-center mt-6">
            <button
              :disabled="isLoading"
              class="bg-transparent border border-zinc-600 text-zinc-200 font-bold py-2 px-8 hover:bg-zinc-300 hover:text-zinc-950 transition-colors text-xs uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
            >
              {{ isLoading ? $t('contact.form.sending') : $t('contact.form.send') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import emailjsService from '../services/emailjsService.js'
import contentData from '../data/content.json'
import TurnstileWidget from '../components/TurnstileWidget.vue'

const { t } = useI18n()

// Import data from JSON
const services = contentData.services
const projects = contentData.projects

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const isLoading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const isDevelopment = import.meta.env.DEV
const turnstileToken = ref('')
const turnstileRef = ref(null)
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY

const clearMessages = () => {
  successMessage.value = ''
  errorMessage.value = ''
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.message = ''
  turnstileToken.value = ''
  if (!isDevelopment && turnstileRef.value) {
    turnstileRef.value.reset()
  }
}

const onTurnstileSuccess = (token) => {
  turnstileToken.value = token
}

const onTurnstileError = () => {
  turnstileToken.value = ''
}

const submitForm = async () => {
  clearMessages()

  if (!form.name || !form.email || !form.message) {
    errorMessage.value = t('contact.form.error')
    return
  }

  // Vérification Turnstile uniquement en production/preview
  if (!isDevelopment && !turnstileToken.value) {
    errorMessage.value = t('contact.form.captchaRequired')
    return
  }

  isLoading.value = true

  try {
    const response = await emailjsService.sendContactMessage({
      name: form.name,
      email: form.email,
      message: form.message,
      turnstileToken: turnstileToken.value
    })

    if (response.success) {
      successMessage.value = t('contact.form.success')
      resetForm()
    } else {
      errorMessage.value = response.message || t('contact.form.serverError')
    }
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}
</script>

