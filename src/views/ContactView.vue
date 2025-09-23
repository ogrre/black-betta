<template>
  <main class="pt-24 pb-16">
    <div class="container mx-auto px-4">
      <h1 class="text-2xl font-bold text-center mb-8 uppercase tracking-widest">Contact Us</h1>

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
          <label class="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider" for="name">Name</label>
          <input
            v-model="form.name"
            :disabled="isLoading"
            class="w-full bg-transparent border border-white/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-white/50 disabled:opacity-50"
            id="name"
            type="text"
            required
          />
        </div>
        <div class="mb-4">
          <label class="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider" for="email">Email</label>
          <input
            v-model="form.email"
            :disabled="isLoading"
            class="w-full bg-transparent border border-white/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-white/50 disabled:opacity-50"
            id="email"
            type="email"
            required
          />
        </div>
        <div class="mb-4">
          <label class="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider" for="message">Message</label>
          <textarea
            v-model="form.message"
            :disabled="isLoading"
            class="w-full bg-transparent border border-white/20 py-2 px-3 focus:outline-none focus:ring-1 focus:ring-white/50 disabled:opacity-50"
            id="message"
            rows="4"
            required
          ></textarea>
        </div>
        <div class="text-center mt-6">
          <button
            :disabled="isLoading"
            class="bg-transparent border border-white text-white font-bold py-2 px-8 hover:bg-white hover:text-primary transition-colors text-xs uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
            type="submit"
          >
            {{ isLoading ? 'Sending...' : 'Send Message' }}
          </button>
        </div>
      </form>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue'
import emailjsService from '../services/emailjsService.js'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const isLoading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const clearMessages = () => {
  successMessage.value = ''
  errorMessage.value = ''
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.message = ''
}

const submitForm = async () => {
  clearMessages()

  if (!form.name || !form.email || !form.message) {
    errorMessage.value = 'Tous les champs sont requis'
    return
  }

  isLoading.value = true

  try {
    const response = await emailjsService.sendContactMessage({
      name: form.name,
      email: form.email,
      message: form.message
    })

    if (response.success) {
      successMessage.value = response.message
      resetForm()
    } else {
      errorMessage.value = response.message || 'Une erreur est survenue'
    }
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isLoading.value = false
  }
}
</script>