import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_GITHUB_URL: process.env.GITHUB_URL,
    NEXT_PUBLIC_LINKEDIN_URL: process.env.LINKEDIN_URL,
  },
};

export default nextConfig;
