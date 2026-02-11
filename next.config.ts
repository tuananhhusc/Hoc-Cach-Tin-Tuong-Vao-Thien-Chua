import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export", // Enables static export
  basePath: isProd ? "/Hoc-Cach-Tin-Tuong-Vao-Thien-Chua" : "",
  assetPrefix: isProd ? "/Hoc-Cach-Tin-Tuong-Vao-Thien-Chua/" : "",
  images: {
    unoptimized: true, // Required for static export
  },
};

export default nextConfig;
