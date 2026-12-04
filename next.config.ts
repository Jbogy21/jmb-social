import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old /design previews became the real pages on 4 December 2026.
  async redirects() {
    return [
      { source: "/design/:look(a|b|c)", destination: "/", permanent: true },
      { source: "/design/:look(a|b|c)/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
