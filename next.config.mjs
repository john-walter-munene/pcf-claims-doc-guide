/** @type {import('next').NextConfig} */
const repo = process.env.REPO_NAME || '';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd && repo ? `/${repo}` : '',
};

export default nextConfig;
