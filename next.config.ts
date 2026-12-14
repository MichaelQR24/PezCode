import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Next must inline the resolved flag in both server and browser bundles.
  // Do not infer the browser mode from CI-only runtime environment variables.
  env: {
    PEZCODE_CATALOG_OFFLINE: process.env.CI === 'true' && process.env.PEZCODE_CI_OFFLINE === '1' ? '1' : '0',
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;