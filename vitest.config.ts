import { defineConfig } from 'vitest/config'

// Plain node environment: the unit tests cover pure helpers and thin wrappers.
// (The previous `nuxt` environment from @nuxt/test-utils is not compatible with
// the installed vitest major.) Playwright e2e specs live in tests/e2e.
export default defineConfig({
  // Nuxt injects import.meta.client at build time; mimic the browser build.
  define: { 'import.meta.client': true },
  test: {
    include: ['tests/unit/**/*.test.ts'],
  },
})
