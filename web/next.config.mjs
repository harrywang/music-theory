import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Fundamentals of Music Theory was the only book here, at /docs/original/... and /docs/interactive/...; links to
  // those (the Riffalo app's among them) now land on its pages under /docs/fundamentals/. Temporary while the
  // library's URLs settle.
  async redirects() {
    return ['', '/zh'].flatMap((lang) => [
      { source: `${lang}/docs`, destination: `${lang}/`, permanent: false },
      { source: `${lang}/docs/:edition(original|interactive)`, destination: `${lang}/docs/fundamentals/:edition`, permanent: false },
      { source: `${lang}/docs/:edition(original|interactive)/:path*`, destination: `${lang}/docs/fundamentals/:edition/:path*`, permanent: false },
    ]);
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
