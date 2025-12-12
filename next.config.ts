import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',      // <--- Genera la carpeta "out" (Sitio Estático)
  images: {
    unoptimized: true,   // <--- Vital para que las imágenes funcionen sin servidor
  },
};

export default nextConfig;