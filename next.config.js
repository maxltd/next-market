/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  env: {
    BASE_URL: process.env.BASE_URL,
    STAND: process.env.STAND
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'the-mono.quantimo.ru',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'b2b.themono.ru',
        port: '',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'themono.ru',
        port: '',
        pathname: '/**'
      }
    ]
  },

  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${process.env.BASE_URL}/api/v1/:path*`
      },
      {
        source: '/files/:path*',
        destination: `${process.env.BASE_URL}/files/:path*`
      }
    ];
  },

  async redirects() {
    return [
      {
        source: '/brands',
        destination: '/',
        permanent: true
      },
      {
        source: '/brands/:slug/products',
        destination: '/brands/:slug',
        permanent: true
      },
      {
        source: '/lk/brand/delivery/shipping-zone',
        destination: '/lk/brand/delivery',
        permanent: true
      }
    ];
  }
};

module.exports = nextConfig;
