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
    window.turnstile.reset(widgetId.value)
    emit('reset')
  }
}

const loadTurnstileScript = () => {
  return new Promise((resolve, reject) => {
    if (window.turnstile) {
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

    // Wait a bit for the script to initialize
    setTimeout(() => {
      if (window.turnstile && turnstileContainer.value) {
        widgetId.value = window.turnstile.render(turnstileContainer.value, {
          sitekey: props.sitekey,
          callback: onSuccess,
          'error-callback': onError,
          theme: props.theme,
          size: props.size
        })
      }
    }, 100)
  } catch (error) {
    console.error('Failed to load Turnstile:', error)
    errorMessage.value = 'Failed to load verification widget.'
  }
})

onUnmounted(() => {
  if (window.turnstile && widgetId.value !== null) {
    window.turnstile.remove(widgetId.value)
  }
})

defineExpose({
  reset
})
</script>