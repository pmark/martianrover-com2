import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    // Serve the static MIDI Opener support page from public/midi-opener/index.html.
    return [{ source: '/midi-opener', destination: '/midi-opener/index.html' }];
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
