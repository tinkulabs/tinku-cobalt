import type { APIRoute } from 'astro';
import { aiMandatoryRules, forbiddenDarkSurfaceColors } from '../../data/tokens';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : 'https://design.tinkulabs.com';
  const forbiddenLines = forbiddenDarkSurfaceColors.map((f) => `- ${f.hex}: ${f.reason}`).join('\n');
  const sharedColorRules = aiMandatoryRules.slice(0, 7).map((r) => `- ${r}`).join('\n');

  const body = `# Tinku Web (Tinku Cobalt · Pure Black) — Tinku Labs

> Especificación para agentes IA al construir portales, documentación y aplicaciones web de Tinku Labs (Astro, Tailwind CSS v4, React). Comparte el 100 % de la paleta Tinku Cobalt + Pure Black con Desktop y Mobile, pero aplica ergonomía y componentes propios de la Web.

## Canonical Resources

- [Tailwind v4 CSS Tokens](${origin}/web/tokens.css): Hoja CSS lista para importar con @theme inline, escalas 0–9 y los 34 tokens Light/Dark.
- [Design Tokens JSON](${origin}/desktop/design-tokens.json): Fuente única de verdad cromática compartida por las tres plataformas.
- [Official Brand Vector Mark](${origin}/images/tinku-bear.svg): Isotipo oficial del oso de anteojos en SVG.
- [Web Identity Guide](${origin}/identidad#web): Reglas editoriales, cabeceras, favicons y OpenGraph.

## Web Ergonomics Rules (How Web Differs from Desktop & Mobile)

- Control Heights: 38–44 px (do NOT copy Desktop's compact 28 px toolbars).
- Top Navigation: Sticky header with clean text links and a 2 px sliding bottom indicator (#F5F7FA white in Dark; #193EBC cobalt in Light). Avoid heavy black button pills in Light mode.
- Hero & Editorial Containers: Cobalt (#2455E6) hero plates with the topographic Encuentro motif on the right and Sillar (#F4F1E9) primary CTAs with Obsidian (#0B1019) text.
- Layout Structure: Wide centered containers (1170–1260 px), multi-column cards, tables and modal dialogs instead of fixed desktop split-pane inspectors.
- Typography: Poppins Bold for headlines, brand wordmark and display titles; Inter for body copy, controls and tabular metrics (tabular-nums).

## Shared Color Contract (Tinku Pure Black & Light)

${sharedColorRules}
- Evitar degradados, resplandores (box-shadow azulados) y transparencias azuladas sobre fondos oscuros.

## Forbidden Colors on General Dark Surfaces

${forbiddenLines}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
