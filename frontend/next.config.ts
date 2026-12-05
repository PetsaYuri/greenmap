import type { NextConfig } from 'next'
import { envValidationSchema } from './src/utils/config/env.validation'

const { error, value: env } = envValidationSchema.validate({
  PORT: process.env.PORT,
  BACKEND_URL: process.env.BACKEND_URL,
  NEXT_PUBLIC_API_BASE_PATH: process.env.NEXT_PUBLIC_API_BASE_PATH,
  NEXT_PUBLIC_API_CITIES_PATH: process.env.NEXT_PUBLIC_API_CITIES_PATH,
  NEXT_PUBLIC_MAP_ATTRIBUTION: process.env.NEXT_PUBLIC_MAP_ATTRIBUTION,
  NEXT_PUBLIC_MAP_CENTER: process.env.NEXT_PUBLIC_MAP_CENTER,
  NEXT_PUBLIC_MAP_ZOOM: process.env.NEXT_PUBLIC_MAP_ZOOM,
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

export default nextConfig
