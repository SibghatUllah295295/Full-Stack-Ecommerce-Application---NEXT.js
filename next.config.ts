import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      'workspace.com.pk',
      'res.cloudinary.com',
      'png.pngtree.com',
      'img.freepik.com',
      'c4.wallpaperflare.com',
    ],
  },
};

export default nextConfig;
