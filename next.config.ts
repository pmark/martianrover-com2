import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    // Stopgap: serve static copies of the Firebase Studio pages until the Astro site launches.
    return {
      beforeFiles: [
        { source: '/', destination: '/legacy/home.html' },
        { source: '/midi-opener', destination: '/legacy/midi-opener.html' },
        { source: '/choreoloop', destination: '/legacy/choreoloop.html' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
