import { createMDX } from 'fumadocs-mdx/next';
import { basePath } from './lib/base-path.mjs';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Served at riffalo.app/resources/theory (see lib/shared.ts).
  basePath,
  // This deployment's own address opens the book.
  async redirects() {
    return [{ source: '/', destination: basePath, basePath: false, permanent: false }];
  },
  // alphaTab script, music font and soundfont: large, rarely changing files.
  async headers() {
    return [
      {
        source: '/alphatab/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
    ];
  },
};

export default withMDX(config);
