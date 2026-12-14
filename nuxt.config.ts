// Detect jika sedang melakukan build untuk HP Android
const isMobileBuild = process.env.CAPACITOR_BUILD === 'true'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Tetap aktifkan SSR untuk Vercel Web, tapi matikan SSR hanya saat build APK Mobile
  ssr: !isMobileBuild,

  app: {
    pageTransition: { name: 'page-fade', mode: 'out-in' },
    layoutTransition: { name: 'page-fade', mode: 'out-in' }
  },

  modules: ["@nuxt/ui", "@nuxtjs/supabase"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.css"],
  
  // Konfigurasi Supabase asli kamu
  supabase: {
    redirect: false,
  },

  // 🟢 TAMBAHAN BARU: Runtime Config untuk Deteksi Member Mode & Config Mobile
  runtimeConfig: {
    public: {
      // Akan bernilai true jika di .env ditulis NUXT_PUBLIC_MEMBER_MODE="true"
      memberMode: process.env.NUXT_PUBLIC_MEMBER_MODE === 'true',

      // Domain publik untuk og:url & og:image, dibaca dari NUXT_PUBLIC_SITE_URL
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://pelacak-keuangan-mulia.vercel.app',
      
      // Keperluan Universal App (Pillar 1)
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Financial App',
      appScheme: process.env.NUXT_PUBLIC_APP_SCHEME || 'myfinance'
    }
  },

  // Preset Nitro dinamis (Vercel untuk Web, Static untuk Mobile)
  nitro: {
    preset: isMobileBuild ? 'static' : 'vercel',
    externals: {
      inline: ['@iconify/utils']
    }
  },

  vite: {
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },
});