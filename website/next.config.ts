import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PREVIEW_EXPORT=1 builds a static copy in out/ for sharing a preview.
  ...(process.env.PREVIEW_EXPORT ? { output: "export" as const } : {}),
  ...(process.env.PREVIEW_EXPORT ? {} : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
