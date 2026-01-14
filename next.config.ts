import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sujeitoprogramador.com"
      }
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
