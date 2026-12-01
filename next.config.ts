import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep Turbopack scoped to this project despite a parent workspace file.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
