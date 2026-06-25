import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 开发环境下代理 /api 请求到 FastAPI 后端
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.BACKEND_URL ?? "http://localhost:8000"}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
