import type { NextConfig } from "next";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  /* config options here */
  output: isProd ? "standalone" : undefined,
  typescript: {
    ignoreBuildErrors: true
  }
};

export default nextConfig;
