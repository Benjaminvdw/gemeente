import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'gemeente',
    compatibilityDate: '2026-12-22',
    domains: ['gemeente.benjaminvdw.dev'],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
})
