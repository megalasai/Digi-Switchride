import type { NextConfig } from "next";
import path from "path";

/** Set when the site is mounted under a path on the admin hostname (App Platform). Leave empty on helloeveez.com. */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../.."),
  eslint: { ignoreDuringBuilds: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: { unoptimized: true },
  async rewrites() {
    const api = (process.env.API_PROXY_TARGET ?? "http://127.0.0.1:4000").replace(/\/$/, "");
    return [{ source: "/api-proxy/:path*", destination: `${api}/api/:path*` }];
  },
};

export default nextConfig;
