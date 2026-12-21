import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "sohobreton.es",
          },
        ],
        destination: "https://www.sohobreton.es/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
