<template>
  <footer class="p-4 text-xs text-white/40 bg-primary border-t border-white/10">
    <div class="container mx-auto flex justify-between items-center">
      <p>{{ $t('footer.copyright') }}</p>
      <div class="flex gap-4">
        <router-link class="hover:text-white transition-colors" to="/legal-mentions">
          {{ $t('footer.legal') }}
        </router-link>
        <router-link class="hover:text-white transition-colors" to="/terms-and-conditions">
          {{ $t('footer.terms') }}
        </router-link>
        <router-link class="hover:text-white transition-colors" to="/cookies">
          {{ $t('footer.cookies') }}
        </router-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>