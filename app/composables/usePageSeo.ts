const SITE_URL = 'https://wordus.xyz'
const OG_IMAGE = `${SITE_URL}/images/ogs/index.png`

/**
 * Per-route SEO: title, description, canonical, Open Graph and Twitter tags.
 * `key` maps to the `seo.<key>` i18n entries, `path` is the canonical path.
 */
export const usePageSeo = (key: 'home' | 'join', path: string) => {
  const { t, locale } = useI18n()
  const url = `${SITE_URL}${path === '/' ? '' : path}`

  useSeoMeta({
    title: () => t(`seo.${key}.title`),
    description: () => t(`seo.${key}.description`),
    ogTitle: () => t(`seo.${key}.title`),
    ogDescription: () => t(`seo.${key}.description`),
    ogUrl: url,
    ogLocale: () => (locale.value === 'en' ? 'en_US' : 'fr_FR'),
    ogImage: OG_IMAGE,
    ogImageAlt: () => t(`seo.${key}.ogImageAlt`),
    twitterTitle: () => t(`seo.${key}.title`),
    twitterDescription: () => t(`seo.${key}.description`),
    twitterImage: OG_IMAGE,
    twitterImageAlt: () => t(`seo.${key}.ogImageAlt`),
  })

  useHead({
    htmlAttrs: { lang: () => locale.value },
    link: [{ rel: 'canonical', href: url }],
  })
}
