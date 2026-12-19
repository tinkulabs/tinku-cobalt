# Tinku Labs · Sistema de Diseño Multiplataforma

Landing y documentación oficial del sistema de diseño de **Tinku Labs**, construido con **Astro**, **Tailwind CSS v4** y animaciones web, gestionado con **pnpm**.

## Arquitectura multiplataforma

El sistema comparte un núcleo común de marca (identidad **Tinku Cobalt**, oso de anteojos, paleta `#2455E6` / `#0B1019` / `#F4F1E9` / `#73DCFF` con escalas `brand` y `dark` 0–9, Inter y Tabler Outline 1,75) y separa claramente la identidad y especificación técnica para tres plataformas:

| Plataforma | Estado | Stack objetivo | Rutas |
| :--- | :--- | :--- | :--- |
| **Desktop** | Activa | Rust + `iced 0.14` | `/desktop/*`, `/identidad/desktop` |
| **Web** | Próximamente | Astro + Tailwind / React | `/web`, `/identidad/web` |
| **Mobile** | Próximamente | iOS y Android (táctil) | `/mobile`, `/identidad/mobile` |

## Estructura principal

```text
src/
├── components/        # Icon, CodeBlock, LoopsArt, DensitySwitch
├── data/              # tokens.ts (JSON + generador tinku.rs), icons.ts, navigation.ts
├── layouts/           # BaseLayout.astro, DocsLayout.astro
├── pages/
│   ├── index.astro              # Landing multiplataforma
│   ├── identidad/               # Identidad separada: núcleo, desktop, web y mobile
│   ├── desktop/                 # Documentación completa + prototipo Tinku PDF + Rust/iced
│   ├── web/index.astro          # Hoja de ruta Web
│   └── mobile/index.astro       # Hoja de ruta Mobile
└── styles/global.css
```

## Comandos con pnpm

```bash
pnpm install    # Instala dependencias
pnpm dev        # Inicia servidor de desarrollo en http://localhost:4321
pnpm lint       # Revisa Astro, TypeScript y la configuración con ESLint
pnpm check      # Verifica tipos de Astro y TypeScript
pnpm build      # Genera build estático en dist/
pnpm preview    # Previsualiza el build de producción
```

Las fotos originales están en `src/assets/`. Astro genera WebP responsivos para la galería y la portada; la vista ampliada carga su propia imagen solo cuando se abre.

## Publicación e indexación

El dominio de producción de la guía es `https://design.tinkulabs.com`. Puedes sustituirlo con `SITE_URL` en el entorno de compilación si la guía se publica en otro dominio. Si verificas Search Console mediante etiqueta HTML, añade el valor de `content` como `PUBLIC_GOOGLE_SITE_VERIFICATION`.

`pnpm build` genera las URL canónicas, las tarjetas para redes, los datos estructurados y `/sitemap-index.xml`. Tras conectar el subdominio al hosting y publicar el sitio, envía `https://design.tinkulabs.com/sitemap-index.xml` en Google Search Console.
