import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.hodleague.com" },
      { protocol: "https", hostname: "s2.coinmarketcap.com" },
    ],
  },
};

export default nextConfig;
