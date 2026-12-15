import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas que ahora son secciones del home. Los enlaces viejos siguen vivos.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
  // Todas las decisiones de arquitectura viven en instrucciones.md.
  // Aquí solo lo que Next.js exige que sea código.
  images: {
    // Cuando incrustemos imágenes externas (GitHub, YouTube thumbnails),
    // agregar los remotePatterns aquí.
    remotePatterns: [],
  },
};

export default nextConfig;
