<template>
  <div>
    <div
      ref="turnstileContainer"
      class="cf-turnstile"
      :data-sitekey="sitekey"
      :data-callback="onSuccess"
      :data-error-callback="onError"
      :data-theme="theme"
      :data-size="size"
    ></div>
    <div v-if="errorMessage" class="text-red-400 text-xs mt-2">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  sitekey: {
    type: String,
    required: true
  },
  theme: {
    type: String,
    default: 'dark'
  },
  size: {
    type: String,
    default: 'normal'
  }
})

const emit = defineEmits(['success', 'error', 'reset'])

const turnstileContainer = ref(null)
const errorMessage = ref('')
const widgetId = ref(null)

const onSuccess = (token) => {
  errorMessage.value = ''
  emit('success', token)
}

const onError = (error) => {
  errorMessage.value = 'Verification failed. Please try again.'
  emit('error', error)
}

const reset = () => {
  if (window.turnstile && widgetId.value !== null) {
    try {
      window.turnstile.reset(widgetId.value)
      errorMessage.value = ''
      emit('reset')
    } catch (error) {
      console.warn('Error resetting Turnstile widget:', error)
      // Si le reset échoue, on peut essayer de re-render
      if (turnstileContainer.value) {
        try {
          window.turnstile.remove(widgetId.value)
          widgetId.value = window.turnstile.render(turnstileContainer.value, {
            sitekey: props.sitekey,
            callback: onSuccess,
            'error-callback': onError,
            theme: props.theme,
            size: props.size
          })
        } catch (renderError) {
          console.error('Error re-rendering Turnstile widget:', renderError)
        }
      }
    }
  }
}

const loadTurnstileScript = () => {
  return new Promise((resolve, reject) => {
    // Vérifier si le script existe déjà dans le DOM
    const existingScript = document.querySelector('script[src*="turnstile"]')
    if (window.turnstile || existingScript) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    script.async = true
    script.defer = true
    script.onload = resolve
    script.onerror = reject
    document.head.appendChild(script)
  })
}

onMounted(async () => {
  try {
    await loadTurnstileScript()

    // Attendre que le script soit complètement initialisé
    const waitForTurnstile = () => {
      return new Promise((resolve) => {
        const checkTurnstile = () => {
          if (window.turnstile && window.turnstile.render) {
            resolve()
          } else {
            setTimeout(checkTurnstile, 50)
          }
        }
        checkTurnstile()
      })
    }

    await waitForTurnstile()

    if (turnstileContainer.value && !widgetId.value) {
      // S'assurer qu'on ne rend qu'un seul widget
      widgetId.value = window.turnstile.render(turnstileContainer.value, {
        sitekey: props.sitekey,
        callback: onSuccess,
        'error-callback': onError,
        theme: props.theme,
        size: props.size
      })
    }
  } catch (error) {
    console.error('Failed to load Turnstile:', error)
    errorMessage.value = 'Failed to load verification widget.'
  }
})

onUnmounted(() => {
  if (window.turnstile && widgetId.value !== null) {
    try {
      window.turnstile.remove(widgetId.value)
      widgetId.value = null
    } catch (error) {
      console.warn('Error removing Turnstile widget:', error)
    }
  }
})

defineExpose({
  reset
})
</script>