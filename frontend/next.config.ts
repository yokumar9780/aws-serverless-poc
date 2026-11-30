import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone', // Required for Lambda Web Functions deployment
};

export default nextConfig;
