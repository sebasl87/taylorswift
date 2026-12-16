import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  trailingSlash: false,

  // i18n sin middleware: el ruteo de idiomas lo resuelve Vercel en el CDN,
  // sin correr código por request (antes el middleware de next-intl corría
  // en cada visita y cada prefetch, y era ~3/4 de la CPU del proyecto).
  // Inglés va sin prefijo (`localePrefix: "as-needed"`), español en /es.
  async redirects() {
    return [
      // /en/... -> /... (lo mismo que hacía el middleware con as-needed)
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },

  async rewrites() {
    return {
      // beforeFiles: antes de que `[locale]` tome "/songs" como locale="songs".
      beforeFiles: [
        { source: "/", destination: "/en" },
        {
          // Todo lo que no sea /es, /en, API, internals ni archivos con extensión.
          source: "/:path((?!es(?:/|$)|en(?:/|$)|api(?:/|$)|_next/|_vercel/|.*\\..*).+)",
          destination: "/en/:path",
        },
      ],
    };
  },

  // Optimización de imágenes
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 año
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.taylorswiftweb.net',
      },
      {
        protocol: 'https',
        hostname: '*.theswiftagency.com',
      },
      {
        protocol: 'https',
        hostname: '*.variety.com',
      },
      {
        protocol: 'https',
        hostname: '*.billboard.com',
      },
      {
        protocol: 'https',
        hostname: '*.rollingstone.com',
      },
      {
        protocol: 'https',
        hostname: '*.people.com',
      },
      {
        protocol: 'https',
        hostname: '*.reddit.com',
      },
      {
        protocol: 'https',
        hostname: '*.news.google.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },

  // Compresión
  compress: true,

  // Experimental features para mejor performance
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
  },
};

export default withNextIntl(nextConfig);
