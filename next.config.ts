import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static export so the site can be served by GitHub Pages or Vercel.
  output: 'export',
  trailingSlash: true,
  devIndicators: false,
  images: {
    // Required for static export; screenshots are already WebP.
    unoptimized: true,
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
