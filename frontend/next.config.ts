import type { NextConfig } from 'next'
import { envValidationSchema } from './src/config/env.validation'

const { error, value: env } = envValidationSchema.validate({
  PORT: process.env.PORT,
  BACKEND_URL: process.env.BACKEND_URL,
})

if (error) {
  throw error
}

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${env.BACKEND_URL}/:path*` }]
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
