import { pricingEdition } from './lib/rec-pricing.mjs'

const preview = process.env.USI_PRICE_PREVIEW
if (preview && (process.env.USI_STAGE !== 'validation' || !['january', 'announcement', 'february'].includes(preview))) {
  throw new Error('Pricing previews are limited to validation builds')
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { REC_PRICE_EDITION: preview || process.env.REC_STATIC_EDITION || pricingEdition() },
  // The three exports share one client bundle and Next navigation protocol.
  ...(process.env.REC_STATIC_BUILD_ID ? { generateBuildId: () => process.env.REC_STATIC_BUILD_ID } : {}),
  ...(process.env.USI_STATIC === '1' ? {output:'export'} : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    ...(process.env.USI_STATIC === '1' ? {loader:'custom',loaderFile:'./static-loader.ts'} : {}),
    formats: ['image/avif', 'image/webp'],
    // Quality levels actually used across the app (next/image quality props).
    qualities: [65, 75, 80],
    // Cache optimized images at the edge for a year (assets are content-stable).
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },
  // Tree-shake icon imports so only the used lucide icons ship to the client.
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig
