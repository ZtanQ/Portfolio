# Portafolio — Gabriel Reyna

[![CI](https://github.com/ZtanQ/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ZtanQ/Portfolio/actions/workflows/ci.yml)

Sitio personal con foco en proyectos de Data y Machine Learning. Next.js 16 +
Tailwind v4, sin backend ni base de datos. El sitio está en
inglés y en español (`/es`); la documentación y los commits, en español.

- **Producción**: <https://portfolio-ztanq.vercel.app>
- **Contrato del proyecto**: `instrucciones.md` — sistema de diseño y reglas de
  tono. Léelo antes de tocar nada.
- **Estado y cola de trabajo**: `HANDOFF.md` — qué está hecho y qué falta.

## Arrancar en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con Turbopack |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run lint` | ESLint |
| `npm run type-check` | Verificación de tipos sin emitir |

Si el build falla con `TS2307` sobre módulos que ya no existen, es caché viejo
de `next dev` en `.next/dev/types/`. Borrar `.next` y reconstruir.

## Estructura

```
src/
  app/                    # Rutas (App Router)
    layout.tsx            # Estructura global y fuentes
    page.tsx              # Home: about, projects, stack, experience, contact
    globals.css           # Tailwind v4 + tokens
    sections.css          # Pantallas, teléfono, tablet y página de proyecto
    projects/[slug]/      # Página de proyecto
    writing/              # Lista de notas y nota individual (MDX)
  components/
    layout/               # Header, footer y secciones del home
    project/              # Galería, filtro, gráficos, visor y diagramas
    blog/                 # Card de nota
  data/                   # Todo el contenido: projects, stack, experience, site
  lib/                    # Lectura de notas
content/blog/             # Notas en MDX
public/
  projects/               # Capturas en WebP, 1600×1000
  certificates/           # Certificados revisados antes de publicar
  logos/                  # Logos de herramientas (simple-icons)
  cv/                     # CV en PDF
```

No hay ruta `/contacto`: el contacto es una sección del home más un enlace en el
footer.

## Agregar contenido

**Un proyecto nuevo**: agregar un objeto al arreglo en `src/data/projects.ts`.
Las páginas de detalle se generan estáticamente desde ese arreglo. El campo
`links.repos` es una lista de `{ label, url }`: con un solo repositorio la
etiqueta es `"Source on GitHub"`; con varios, cada etiqueta dice qué contiene.

**Una nota**: crear `content/blog/mi-slug.mdx` con este frontmatter:

```yaml
---
title: "Title of the note"
date: "2026-09-01"
description: "One or two lines for the card and the meta description."
tags: ["methodology", "post-mortem"]
---
```

El slug de la URL es el nombre del archivo sin extensión. El tiempo de lectura
se calcula a 220 palabras por minuto.

**El CV**: editar `cv/gabriel-reyna-cv.tex`, compilar y copiar el PDF a
`public/cv/gabriel-reyna-cv.pdf` conservando el nombre — la ruta está fijada en
`cvPath`, dentro de `src/data/site.ts`. Instrucciones completas en
`cv/README.md`.

## Deploy

GitHub → Vercel, deploy automático desde `main`. Ya está conectado.

`site.url` en `src/data/site.ts` es la única fuente del dominio: de ahí salen
`metadataBase`, `openGraph.url`, el sitemap, robots y el JSON-LD de Person.

Pendiente: activar 2FA en GitHub y Vercel (ver `instrucciones.md` §4).
