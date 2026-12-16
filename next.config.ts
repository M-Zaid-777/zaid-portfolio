import type { NextConfig } from "next";

const basePath =
  process.env.NODE_ENV === "production" && process.env.VERCEL !== "1"
    ? "/zaid-portfolio"
    : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://m-zaid-777.github.io/zaid-portfolio",
  },
};

export default nextConfig;
