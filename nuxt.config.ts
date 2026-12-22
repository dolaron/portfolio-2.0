// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  app: {
    head: {
      title: 'Damian Jankowski — Developer',
      meta: [
        { name: 'description', content: 'Developer portfolio of Damian Jankowski.' },
        { name: 'theme-color', content: '#b8c1bf' }
      ]
    }
  },
  css: ['~/assets/main.css']
})
