<template>
  <main class="pt-24 pb-16">
    <div class="container mx-auto px-4">
      <h1 class="text-2xl font-bold text-center mb-12 uppercase tracking-widest">{{ $t('pages.about.title') }}</h1>
      <div class="max-w-4xl mx-auto text-white/60 text-xs leading-relaxed space-y-6">
        <p v-for="paragraph in $t('pages.about.content').split('\\n')" :key="paragraph" class="mb-4">
          {{ paragraph }}
        </p>
      </div>
    </div>
  </main>
</template>

<script setup>
</script>