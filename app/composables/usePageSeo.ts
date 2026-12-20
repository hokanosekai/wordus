const SITE_URL = 'https://wordus.xyz'
const OG_IMAGE = `${SITE_URL}/images/ogs/index.png`

/**
 * Per-route SEO: title, description, Open Graph and Twitter tags.
 * Canonical, hreflang alternates, html lang and og:locale are set app-wide in
 * app.vue via @nuxtjs/i18n `useLocaleHead`, so they follow the current locale.
 * `key` maps to the `seo.<key>` i18n entries.
 */
export const usePageSeo = (key: 'home' | 'join') => {
  const { t } = useI18n()

  useSeoMeta({
    title: () => t(`seo.${key}.title`),
    description: () => t(`seo.${key}.description`),
    ogTitle: () => t(`seo.${key}.title`),
    ogDescription: () => t(`seo.${key}.description`),
    ogImage: OG_IMAGE,
    ogImageAlt: () => t(`seo.${key}.ogImageAlt`),
    twitterTitle: () => t(`seo.${key}.title`),
    twitterDescription: () => t(`seo.${key}.description`),
    twitterImage: OG_IMAGE,
    twitterImageAlt: () => t(`seo.${key}.ogImageAlt`),
  })

}
