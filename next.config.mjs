/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React Strict Mode for better development experience
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.oopbuy.com',
      },
    ],
  },

  // Compression
  compress: true,

  // Headers for SEO and security
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Redirects for SEO
  async redirects() {
    return [
      // Main spreadsheet redirect to oopbuysheet.com
      {
        source: '/oopbuy-spreadsheet',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      // QC pictures redirect to oopbuysheet.com
      {
        source: '/oopbuy-qc-fotos',
        destination: 'https://oopbuysheet.com/qc-pictures',
        permanent: true,
      },
      // Canonical redirect: /oopbuy-spreadsheets -> oopbuysheet.com
      {
        source: '/oopbuy-spreadsheets',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      // Common typos
      {
        source: '/spreadsheet',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      // Produktliste redirect to oopbuysheet.com
      {
        source: '/oopbuy-produktliste',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      {
        source: '/anleitung',
        destination: '/oopbuy-anleitung',
        permanent: true,
      },
      {
        source: '/qc-fotos',
        destination: 'https://oopbuysheet.com/qc-pictures',
        permanent: true,
      },
      // Category pages redirect to oopbuysheet.com
      {
        source: '/spreadsheets/schuhe',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      {
        source: '/spreadsheets/hoodies',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      {
        source: '/spreadsheets/jacken',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
      {
        source: '/spreadsheets/:path*',
        destination: 'https://oopbuysheet.com/oopbuy-spreadsheet',
        permanent: true,
      },
    ];
  },

  // Trailing slash configuration
  trailingSlash: false,

  // Power by header removal
  poweredByHeader: false,
};

export default nextConfig;
