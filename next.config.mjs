// GitHub Pages serves this repo from /portfolio, so the deploy workflow sets PAGES_BASE_PATH.
// Locally it is empty and `npm run dev` stays at http://localhost:3000.
const basePath = process.env.PAGES_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',          // plain static files in ./out
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Files in /public are not prefixed automatically, so the app reads this.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
