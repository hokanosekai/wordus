// Umami analytics — inject the standard tracker from RUNTIME config.
//
// Replaces the nuxt-umami module, which baked host/id into the client bundle at
// build time (env-specific image). Here everything comes from runtimeConfig.public
// (NUXT_PUBLIC_UMAMI_HOST / _ID / _DOMAINS / _ENVIRONMENT), so the same image
// works in any environment — or with no analytics when host/id are unset.
//
// Universal plugin: useHead renders the <script> tags server-side into the
// initial HTML head; Umami's script.js auto-tracks page views (incl. SPA
// navigations). The inline before-send hook is emitted first so the global
// exists when the tracker runs.
import { BEFORE_SEND_GLOBAL, BEFORE_SEND_SOURCE } from '~/utils/analytics'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig().public
  const umami = config.umami as
    | { host?: string; id?: string; domains?: string; environment?: string }
    | undefined

  if (!umami?.host || !umami?.id) return

  useHead({
    script: [
      { key: 'umami-before-send', innerHTML: BEFORE_SEND_SOURCE },
      {
        key: 'umami-tracker',
        src: `${umami.host}/script.js`,
        'data-website-id': umami.id,
        'data-performance': 'true',
        'data-errors': 'true',
        'data-release': `wordus@${config.version}`,
        'data-environment': umami.environment || 'production',
        ...(umami.domains ? { 'data-domains': umami.domains } : {}),
        'data-before-send': BEFORE_SEND_GLOBAL,
        defer: true,
      },
    ],
  })

  // Session properties (no id: stays anonymous). The tracker is deferred, so it
  // may not be ready at mount: wait for window load in that case.
  nuxtApp.hook('app:mounted', () => {
    nuxtApp.runWithContext(() => {
      const { identify } = useUmami()
      const colorMode = useColorMode()
      const i18n = nuxtApp.$i18n as { locale: { value: string } }

      const send = () => {
        if (window.umami) identify({ lang: i18n.locale.value, theme: colorMode.value })
        else window.addEventListener('load', send, { once: true })
      }

      send()
      watch([() => i18n.locale.value, () => colorMode.value], send)
    })
  })
})
