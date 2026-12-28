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
        // 308 permanente (conserva el método). El 307 de Vercel → Domains se revisa aparte.
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
