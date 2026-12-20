<template>
  <div>
    <section class="max-w-3xl mx-auto px-4 pt-12 text-center">
      <h1 class="text-4xl font-bold text-text-primary mb-6">{{ $t('landing.title') }}</h1>
      <p class="text-lg text-text-secondary">{{ $t('landing.pitch') }}</p>
    </section>

    <section class="max-w-3xl mx-auto px-4 pt-12">
      <h2 class="text-2xl font-bold text-text-primary mb-4">{{ $t('landing.howTitle') }}</h2>
      <ol class="list-decimal pl-6 space-y-2 text-text-secondary">
        <li v-for="step in steps" :key="step">{{ step }}</li>
      </ol>
    </section>

    <section class="max-w-3xl mx-auto px-4 pt-12">
      <h2 class="text-2xl font-bold text-text-primary mb-4">{{ $t('landing.langTitle') }}</h2>
      <p class="text-text-secondary">{{ $t('landing.langText') }}</p>
    </section>

    <section class="max-w-3xl mx-auto px-4 pt-12">
      <h2 class="text-2xl font-bold text-text-primary">{{ $t('landing.playTitle') }}</h2>
    </section>

    <ClientOnly>
      <HomeCreateJoinForm />
      <template #fallback>
        <div class="min-h-[40rem]" />
      </template>
    </ClientOnly>

    <p class="max-w-3xl mx-auto px-4 pb-12 text-center text-text-secondary">
      {{ $t('landing.ctaText') }}
      <NuxtLink :to="localePath('/join')" class="underline text-text-primary hover:opacity-80">{{ $t('landing.ctaLink') }}</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
const { tm, rt, locale } = useI18n()
const localePath = useLocalePath()

definePageMeta({ layout: 'default' })

usePageSeo('home')

const steps = computed(() => (tm('landing.steps') as string[]).map((s) => rt(s)))

const SITE_URL = 'https://wordus.xyz'

useHead({
  script: [
    {
      type: 'application/ld+json',
      key: 'ld-json',
      innerHTML: () =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: 'Wordus',
              inLanguage: ['fr', 'en'],
            },
            {
              '@type': 'VideoGame',
              '@id': `${SITE_URL}/#game`,
              url: `${SITE_URL}/`,
              name: 'Wordus',
              description: 'Free real-time multiplayer typing game played in the browser.',
              genre: ['Typing game', 'Word game', 'Party game'],
              applicationCategory: 'Game',
              gamePlatform: 'Web browser',
              operatingSystem: 'Any',
              playMode: 'MultiPlayer',
              numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 6 },
              inLanguage: ['fr', 'en'],
              image: `${SITE_URL}/images/ogs/index.png`,
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
              isPartOf: { '@id': `${SITE_URL}/#website` },
            },
          ],
        }),
    },
  ],
})
</script>
