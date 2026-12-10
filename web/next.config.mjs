import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // The book has no contents page of its own: /docs opens the introduction.
  async redirects() {
    return [
      { source: '/docs', destination: '/docs/introduction', permanent: false },
      { source: '/zh/docs', destination: '/zh/docs/introduction', permanent: false },
    ];
  },
};

export default withMDX(config);
