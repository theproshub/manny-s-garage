import type { NextConfig } from "next";

/* STATIC_EXPORT=1 (set by `npm run build:cloudflare`) builds the whole site
   as plain files in ./out for Cloudflare. Without it, the build is unchanged,
   so the Vercel deployment keeps working during the move. */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport ? { output: "export" as const } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    // A static export has no server to resize images, so serve them as-is.
    unoptimized: staticExport,
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
