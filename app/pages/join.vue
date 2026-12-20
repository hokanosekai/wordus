<template>
  <div class="flex-1 flex flex-col">
    <section class="max-w-3xl mx-auto px-4 pt-12 text-center">
      <h1 class="text-4xl font-bold text-text-primary mb-6">{{ $t('joinPage.title') }}</h1>
      <p class="text-lg text-text-secondary">{{ $t('joinPage.text') }}</p>
    </section>

    <ClientOnly>
      <HomeJoinInviteForm />
    </ClientOnly>

    <p class="max-w-3xl mx-auto px-4 pb-12 text-center text-text-secondary">
      {{ $t('joinPage.createText') }}
      <NuxtLink :to="localePath('/')" class="underline text-text-primary hover:opacity-80">{{ $t('joinPage.createLink') }}</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

definePageMeta({ layout: 'default' })

usePageSeo('join')
</script>
