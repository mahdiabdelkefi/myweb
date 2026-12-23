export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: false },
  app: {
    head: {
      title: 'myweb',
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'description', content: 'Expériences interactives, mes propres idées.' }],
    },
  },
})
