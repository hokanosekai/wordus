<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// Locale-aware head: html lang, canonical, hreflang alternates (+ x-default),
// og:locale and og:url follow the current route locale.
const i18nHead = useLocaleHead({ dir: false, seo: true })
useHead({
  htmlAttrs: { lang: () => i18nHead.value.htmlAttrs?.lang },
  link: () => i18nHead.value.link || [],
  meta: () => i18nHead.value.meta || [],
})

// Initialize game store and socket on app mount
onMounted(() => {
  console.log('[App] Initializing socket...')
  const gameStore = useGameStore()
  gameStore.initSocket()
})

onUnmounted(() => {
  console.log('[App] Cleaning up socket...')
  const gameStore = useGameStore()
  gameStore.cleanupSocket()
})
</script>
