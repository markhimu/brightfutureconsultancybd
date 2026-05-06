// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
  ],

  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600, 700, 800],
      Poppins: [300, 400, 500, 600, 700, 800],
    },
    display: 'swap',
    preload: true,
  },

  app: {
    head: {
      title: 'Bright Future Consultancy - Study Abroad with Confidence',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Bright Future Consultancy guides you to your dream university with expert support. Study abroad guidance, university admission, visa processing, and scholarship assistance.',
        },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:title', content: 'Bright Future Consultancy - Study Abroad with Confidence' },
        { property: 'og:description', content: 'We guide you to your dream university with expert support.' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
})
