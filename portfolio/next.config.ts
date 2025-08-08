import type { NextConfig } from "next";

const nextConfig: NextConfig = {


  transpilePackages: ['three']

  /* config options here */
};

const withTM = require('next-transpile-modules')(['three'])
module.exports = withTM()



export default nextConfig;
