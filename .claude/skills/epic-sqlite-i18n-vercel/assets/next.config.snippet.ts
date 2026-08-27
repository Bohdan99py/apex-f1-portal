import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  outputFileTracingIncludes: {
    "/**/*": ["./src/data/**/*.db"],
  },
};

export default nextConfig;
