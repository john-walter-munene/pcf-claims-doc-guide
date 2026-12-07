/** @type {import('next').NextConfig} */
const repo = process.env.REPO_NAME || '';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd && repo ? `/${repo}` : '',
  // Exposed to the client so plain <img src> and other asset URLs pick up the basePath.
  env: { NEXT_PUBLIC_BASE_PATH: isProd && repo ? `/${repo}` : '' },
};

export default nextConfig;
