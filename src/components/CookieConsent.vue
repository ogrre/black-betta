<template>
  <div
    v-if="showConsent"
    class="fixed bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-sm border-t border-white/10 p-4 text-white z-50"
  >
    <div class="container mx-auto">
      <div class="max-w-4xl mx-auto">
        <h3 class="text-sm font-bold mb-3 uppercase tracking-wider">{{ $t('cookie.title') }}</h3>
        <p class="text-xs text-white/70 mb-4 leading-relaxed">
          {{ $t('cookie.message') }}.
          <router-link class="underline hover:text-white ml-1" to="/cookies">{{ $t('cookie.learnMore') }}</router-link>.
        </p>

        <!-- Boutons d'action -->
        <div class="flex flex-col sm:flex-row gap-2 justify-end">
          <button
            @click="acceptCookies"
            class="bg-white text-primary py-2 px-6 hover:bg-white/90 transition-colors text-xs uppercase tracking-widest font-medium"
          >
            {{ $t('cookie.accept') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const showConsent = ref(false)

onMounted(() => {
  const existingConsent = localStorage.getItem('cookie_consent')
  if (!existingConsent) {
    showConsent.value = true
  }
})

const acceptCookies = () => {
  const consentData = {
    essential: true,
    timestamp: new Date().toISOString()
  }

  localStorage.setItem('cookie_consent', JSON.stringify(consentData))
  showConsent.value = false
}
</script>