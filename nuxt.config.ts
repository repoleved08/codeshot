export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  nitro: {
    serverAssets: [
      { baseName: 'fonts', dir: './server/assets/fonts' },
    ],
  },
})
