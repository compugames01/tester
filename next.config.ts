import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's1.kalu4ever.online',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/gh/lipis/flag-icons@7.5.0/flags/4x3/**',
      },
      {
        protocol: 'https',
        hostname: 'i.postimg.cc',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'iili.io',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'vimeo.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.vimeocdn.com',
        pathname: '/**',
      },
    ],
    unoptimized: true,
    /*
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [430, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 128, 256, 384, 512],
    qualities: [25, 50, 75, 100],
    */
    minimumCacheTTL: 0, // Sin caché en imágenes
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://dcbbwymp1bhlf.cloudfront.net http://dcbbwymp1bhlf.cloudfront.net; img-src 'self' data: https: https://c.bing.com; style-src 'self' 'unsafe-inline';",
  },
  experimental: {
    optimizePackageImports: [
      'next/image',
      'react',
      'react-dom',
      '@/contexts',
      '@/hooks',
      '@/lib',
      '@/models',
      '@/app',
      '@/config',
      '@/components',
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  transpilePackages: [],
  compress: true,
  poweredByHeader: false,
  generateEtags: false,

  // Headers anti-caché para TODOS los recursos
  async headers() {
    return [
      // Headers globales para todas las rutas
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate, post-check=0, pre-check=0, max-age=0, s-maxage=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: 'Thu, 01 Jan 1970 00:00:00 GMT',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://*.clarity.ms https://www.google.com https://www.gstatic.com https://*.google.com https://accounts.google.com https://dcbbwymp1bhlf.cloudfront.net http://dcbbwymp1bhlf.cloudfront.net https://www.googletagmanager.com",
              "script-src-elem 'self' 'unsafe-inline' https://challenges.cloudflare.com https://*.clarity.ms https://www.google.com https://www.gstatic.com https://*.google.com https://accounts.google.com https://dcbbwymp1bhlf.cloudfront.net http://dcbbwymp1bhlf.cloudfront.net https://www.googletagmanager.com",
              "frame-src 'self' https://challenges.cloudflare.com https://player.vimeo.com https://www.google.com https://*.google.com https://accounts.google.com",
              "style-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://fonts.googleapis.com https://accounts.google.com https://www.google.com https://*.google.com",
              "style-src-elem 'self' 'unsafe-inline' https://challenges.cloudflare.com https://fonts.googleapis.com https://accounts.google.com https://www.google.com https://*.google.com",
              "img-src 'self' data: https: blob: https://c.bing.com",
              "media-src 'self' https://s1.kalu4ever.online blob:",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://challenges.cloudflare.com https://*.clarity.ms https://vimeo.com https://player.vimeo.com https://www.google.com https://www.gstatic.com https://*.google.com https://accounts.google.com https://www.googleapis.com https://s1.kalu4ever.online https://i.postimg.cc https://c.bing.com https://www.google-analytics.com https://www.googletagmanager.com",
              "worker-src 'self' blob:",
            ].join('; '),
          },
        ],
      },
 
      {
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: 'Thu, 01 Jan 1970 00:00:00 GMT',
          },
        ],
      },
      // Headers para archivos estáticos
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: 'Thu, 01 Jan 1970 00:00:00 GMT',
          },
        ],
      },
      // Headers para API routes
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: 'Thu, 01 Jan 1970 00:00:00 GMT',
          },
        ],
      },
    ];
  },
};

export default nextConfig;