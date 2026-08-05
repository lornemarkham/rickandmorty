/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.rickandmortyapi.com',
      },
    ],
  },
};

module.exports = nextConfig;
