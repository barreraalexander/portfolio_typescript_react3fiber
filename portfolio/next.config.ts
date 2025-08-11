import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  output: 'export',
  trailingSlash: true,


  transpilePackages: ['three']

  /* config options here */
};

const withTM = require('next-transpile-modules')(['three'])
module.exports = withTM()



export default nextConfig;
