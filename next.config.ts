import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "oncallclerk.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
