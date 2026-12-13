import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE_PATH ?? "",
  trailingSlash: true,
  images: { unoptimized: true },
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Keep the static invitation styled even while Pages is serving assets slowly.
    inlineCss: true,
  },
};

export default nextConfig;
