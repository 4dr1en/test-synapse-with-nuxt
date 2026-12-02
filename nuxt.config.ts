import { createVuetifyOptions } from '@cnamts/synapse/vuetifyOptions'
import type { VOptions } from 'vuetify-nuxt-module'

const vuetifyDefaultConfiguration = createVuetifyOptions()

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['@cnamts/synapse/synapse.css'],
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    moduleOptions: {
      /* module options */
    },
    vuetifyOptions: {
      ...vuetifyDefaultConfiguration,
      icons: {
        defaultSet: 'mdi-svg'
      }
    } as VOptions
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
