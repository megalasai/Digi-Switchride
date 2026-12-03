import type { NextConfig } from "next";
import path from "path";

/** Public URL prefix on the admin hostname. Do not set Next `basePath` — App Platform strips this prefix. */
const publicPrefix = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../.."),
  eslint: { ignoreDuringBuilds: true },
  ...(publicPrefix ? { assetPrefix: publicPrefix } : {}),
  images: { unoptimized: true },
  async rewrites() {
    const api = (process.env.API_PROXY_TARGET ?? "http://127.0.0.1:4000").replace(/\/$/, "");
    const proxy = [{ source: "/api-proxy/:path*", destination: `${api}/api/:path*` }];
    if (!publicPrefix) return proxy;
    return {
      beforeFiles: [
        { source: `${publicPrefix}/_next/:path*`, destination: "/_next/:path*" },
        { source: `${publicPrefix}/:path*`, destination: "/:path*" },
        { source: publicPrefix, destination: "/" },
      ],
      afterFiles: proxy,
    };
  },
};

export default nextConfig;
