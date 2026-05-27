import { withBase } from 'ufo'

/**
 * Prefixes a /public asset path with the app base URL.
 *
 * Nuxt applies `app.baseURL` to build assets (_nuxt) and <NuxtLink>, but NOT
 * to hardcoded `<img src="/...">` references into /public. On a project-pages
 * deploy (served under /straco-prototype/) those would 404. Wrap every static
 * asset src in this so it resolves under the base in production while staying
 * `/...` in dev (baseURL = '/').
 */
export const useAsset = (path: string) =>
  withBase(path, useRuntimeConfig().app.baseURL)
