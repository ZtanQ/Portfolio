import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas que ahora son secciones del home. Los enlaces viejos siguen vivos.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/es/projects", destination: "/es#projects", permanent: true },
      { source: "/es/about", destination: "/es#about", permanent: true },
      // Proyecto retirado. Temporal, por si vuelve.
      { source: "/projects/ski-recommender", destination: "/#projects", permanent: false },
      { source: "/es/projects/ski-recommender", destination: "/es#projects", permanent: false },
      // Una sola dirección por página: el inglés no lleva prefijo.
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+", permanent: true },
    ];
  },
  // Las rutas viven en app/[lang]. Lo que no empieza con /es es inglés.
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      {
        source:
          "/:first((?!(?:es|_next|_vercel)(?:/|$))[^/]+)/:rest*",
        destination: "/en/:first/:rest*",
      },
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
