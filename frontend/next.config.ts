import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import { envValidationSchema } from './src/utils/config/env.validation'

const withNextIntl = createNextIntlPlugin('./src/utils/i18n/request.ts')

const { error, value: env } = envValidationSchema.validate({
  PORT: process.env.PORT,
  BACKEND_URL: process.env.BACKEND_URL,
  LOCALE_COOKIE_MAX_AGE_SECONDS: process.env.LOCALE_COOKIE_MAX_AGE_SECONDS,
  SUPPORTED_LOCALES: process.env.SUPPORTED_LOCALES,
  DEFAULT_LOCALE: process.env.DEFAULT_LOCALE,
  NEXT_PUBLIC_API_BASE_PATH: process.env.NEXT_PUBLIC_API_BASE_PATH,
  NEXT_PUBLIC_API_CITIES_PATH: process.env.NEXT_PUBLIC_API_CITIES_PATH,
  NEXT_PUBLIC_API_GREEN_AREAS_PATH:
    process.env.NEXT_PUBLIC_API_GREEN_AREAS_PATH,
  NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE:
    process.env.NEXT_PUBLIC_API_GREEN_AREAS_PAGE_SIZE,
  NEXT_PUBLIC_API_BUILDINGS_PATH: process.env.NEXT_PUBLIC_API_BUILDINGS_PATH,
  NEXT_PUBLIC_API_BUILDINGS_PAGE_SIZE:
    process.env.NEXT_PUBLIC_API_BUILDINGS_PAGE_SIZE,
  NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH:
    process.env.NEXT_PUBLIC_API_CONTEXT_OBJECTS_PATH,
  NEXT_PUBLIC_API_CONTEXT_OBJECTS_PAGE_SIZE:
    process.env.NEXT_PUBLIC_API_CONTEXT_OBJECTS_PAGE_SIZE,
  NEXT_PUBLIC_API_CELLS_PATH: process.env.NEXT_PUBLIC_API_CELLS_PATH,
  NEXT_PUBLIC_API_CELLS_PAGE_SIZE: process.env.NEXT_PUBLIC_API_CELLS_PAGE_SIZE,
  NEXT_PUBLIC_API_SCENARIO_CALCULATION_PATH:
    process.env.NEXT_PUBLIC_API_SCENARIO_CALCULATION_PATH,
  NEXT_PUBLIC_SCENARIO_CALCULATION_DELAY_MS:
    process.env.NEXT_PUBLIC_SCENARIO_CALCULATION_DELAY_MS,
  NEXT_PUBLIC_MAP_ATTRIBUTION: process.env.NEXT_PUBLIC_MAP_ATTRIBUTION,
  NEXT_PUBLIC_MAP_CENTER: process.env.NEXT_PUBLIC_MAP_CENTER,
  NEXT_PUBLIC_MAP_ZOOM: process.env.NEXT_PUBLIC_MAP_ZOOM,
  NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX:
    process.env.NEXT_PUBLIC_MAP_BUILDINGS_PANE_Z_INDEX,
  NEXT_PUBLIC_MAP_CONTEXT_OBJECTS_PANE_Z_INDEX:
    process.env.NEXT_PUBLIC_MAP_CONTEXT_OBJECTS_PANE_Z_INDEX,
  NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX:
    process.env.NEXT_PUBLIC_MAP_CELLS_PANE_Z_INDEX,
  NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX:
    process.env.NEXT_PUBLIC_MAP_PLANTABLE_AREAS_PANE_Z_INDEX,
  NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX:
    process.env.NEXT_PUBLIC_MAP_PLANTINGS_PANE_Z_INDEX,
  NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS:
    process.env.NEXT_PUBLIC_API_REQUEST_TIMEOUT_MS,
})

if (error) {
  throw error
}

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  async rewrites() {
    return [
      { source: '/api/:path*', destination: `${env.BACKEND_URL}/api/:path*` },
    ]
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default withNextIntl(nextConfig)
