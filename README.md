# Tinku Labs · Sistema de Diseño Multiplataforma

Landing y documentación oficial del sistema de diseño **Tinku Cobalt** de **Tinku Labs**, construido con **Astro**, **Tailwind CSS v4** y animaciones web, gestionado con **pnpm**.

## Arquitectura multiplataforma y variante Tinku Pure Black

El sistema conserva la identidad **Tinku Cobalt** (oso de anteojos, `#2455E6` Azul Cobalto con `primaryShade: 6`, `#0B1019` Obsidiana corporativa, `#F4F1E9` Blanco Sillar, `#73DCFF` Cian Glaciar para IA, escala `brand` 0–9, tipografía Inter + Poppins Bold e iconografía Tabler Outline 1,75) y comparte los mismos temas entre Desktop, Web y Mobile:

- **Modo Dark (`Tinku Pure Black`):** Fondo principal y lienzo en `#000000` (`--pure-black` / `dark.9`) y escala `dark` 0–9 de grises neutros puros (`#0C0C0C` barras, `#101010` paneles, `#191919` superficies elevadas, `#292929` divisores), sin tonalidades azuladas.
- **Modo Light:** Conserva las superficies claras y utiliza cobalto suave para la navegación activa (`--nav-active: #E4ECFF`, `--nav-active-ink: #193EBC`), mientras en Dark emplea alto contraste neutro (`--nav-active: #F5F7FA`, `--nav-active-ink: #0B1019`).

| Plataforma | Estado | Stack objetivo | Rutas |
| :--- | :--- | :--- | :--- |
| **Desktop** | Activa | Rust + `iced 0.14` | `/desktop/*`, `/identidad/desktop` |
| **Web** | Landing activa | Astro + Tailwind / React | `/web`, `/web/dashboards`, `/identidad/web` |
| **Mobile** | Próximamente | iOS y Android (táctil) | `/mobile`, `/identidad/mobile` |

## Fuente única de verdad y archivos para IA

La paleta del sitio y las exportaciones para Web y Desktop se generan desde [`design-tokens.json`](./design-tokens.json). Al compilar, se publican:

- `/color` — Guía global interactiva con paleta, bordes para Tailwind y Mantine y validación WCAG AA.
- `/design-tokens.json` — Paleta base, escalas `brand` y `dark` (0–9), 34 tokens semánticos Light/Dark y reglas para IA. `/desktop/design-tokens.json` es un alias compatible.
- `/web/tokens.css` y `/desktop/tinku.rs` — Exportaciones de la misma paleta para Tailwind v4 y Rust + `iced`.
- `/desktop/AI-GUIDELINES.md` — Guía técnica en Markdown ([`AI-GUIDELINES.md`](./AI-GUIDELINES.md)) para agentes de IA en Rust + `iced 0.14`.
- `/llms.txt`, `/desktop/llms.txt`, `/web/llms.txt` y `/mobile/llms.txt` — Guías para LLMs con las reglas compartidas.

## Estructura principal

```text
├── design-tokens.json # Fuente única de verdad de paleta y tokens semánticos
├── AI-GUIDELINES.md   # Reglas obligatorias de implementación para agentes IA
└── src/
    ├── components/    # Icon, CodeBlock, LoopsArt, DensitySwitch, secciones
    ├── data/          # tokens.ts (derivado de design-tokens.json + tinku.rs), icons.ts, navigation.ts
    ├── layouts/       # BaseLayout.astro, DocsLayout.astro
    ├── pages/
    │   ├── index.astro              # Landing multiplataforma
    │   ├── llms.txt.ts              # Índice raíz para LLMs
    │   ├── identidad/               # Identidad separada: núcleo, desktop, web y mobile
    │   ├── color/                   # Paleta global y contraste
    │   ├── desktop/                 # Guía Rust + tinku.rs + AI-GUIDELINES.md + llms.txt
    │   ├── web/                     # Landing (TINKU-WEB-MOTION.md), tokens y Dashboards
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

## Publicación e indexación

El dominio de producción de la guía es `https://design.tinkulabs.com`. Puedes sustituirlo con `SITE_URL` en el entorno de compilación si la guía se publica en otro dominio.
