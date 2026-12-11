import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A single build worker avoids Windows EPERM failures creating parallel
  // prerender segment directories in this managed workspace.
  experimental: { cpus: 1 },
  // Production source maps can reveal original client-side sources. Server-only
  // logic and credentials must remain outside client bundles regardless.
  productionBrowserSourceMaps: false,
  async headers() {
    const commonHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ];
    const productionHeaders =
      process.env.NODE_ENV === "production"
        ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
        : [];

    return [
      {
        source: "/:path*",
        headers: [...commonHeaders, ...productionHeaders],
      },
      {
        source: "/api/v1/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
