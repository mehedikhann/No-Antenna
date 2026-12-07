import type { NextConfig } from "next";

const imageCache = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/:path*.(svg|png|jpg|jpeg|webp|avif|ico)", headers: [{ key: "Cache-Control", value: imageCache }] },
      { source: "/tech/:path*", headers: [{ key: "Cache-Control", value: imageCache }] },
    ];
  },
};

export default nextConfig;
