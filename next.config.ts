import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Export estático — compatible con GitHub Pages + tu CNAME */
  output: "export",
  /* Sin optimización de imágenes en servidor (hosting estático) */
  images: { unoptimized: true },
  /* Sin barra de desarrollo deslizante */
  devIndicators: false,
  /* PPR/cacheComponents no es compatible con export estático; este sitio no necesita server rendering */
  cacheComponents: false,
  partialPrefetching: false,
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
