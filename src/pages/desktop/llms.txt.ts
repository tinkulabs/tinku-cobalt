import type { APIRoute } from 'astro';
import {
  aiMandatoryRules,
  allSemanticTokens,
  baseColors,
  brandScale,
  darkScale,
  forbiddenDarkSurfaceColors,
  semanticTokenCount,
} from '../../data/tokens';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : 'https://design.tinkulabs.com';

  const baseLines = baseColors
    .map((c) => `- ${c.variable}: ${c.hex} (${c.note})`)
    .join('\n');

  const brandLines = brandScale
    .map((s) => `- ${s.token}: ${s.hex}${s.badge ? ` [${s.badge}]` : ''}`)
    .join('\n');

  const darkLines = darkScale
    .map((s) => `- ${s.token}: ${s.hex}${s.usage ? ` (${s.usage})` : ''}`)
    .join('\n');

  const semanticLines = allSemanticTokens
    .map((t) => `- ${t.variable} (${t.rustConst}): Light ${t.light} | Dark ${t.dark} — ${t.label}`)
    .join('\n');

  const ruleLines = aiMandatoryRules.map((r) => `- ${r}`).join('\n');

  const forbiddenLines = forbiddenDarkSurfaceColors
    .map((f) => `- ${f.hex}: ${f.reason}`)
    .join('\n');

  const body = `# Tinku Cobalt Desktop (Tinku Pure Black) — Tinku Labs

> Especificación oficial del sistema de diseño de escritorio de Tinku Labs para aplicaciones nativas en Rust + iced 0.14. Diseñado para que cualquier agente de IA implemente los temas Light y Dark (variante Tinku Pure Black) con exactitud cromática y contraste WCAG AA.

## Canonical Resources

- [Desktop Design Guide](${origin}/desktop): Documentación interactiva completa, componentes, Tinku PDF, Tinku Encoder, Tinku Stream y módulo Rust.
- [Color y contraste](${origin}/color): Paleta global para Desktop, Web y Mobile, con validación WCAG AA.
- [Design Tokens JSON](${origin}/design-tokens.json): Fuente única de verdad legible por máquina con variables base, escalas 0–9, los ${semanticTokenCount} tokens semánticos Light/Dark y reglas de implementación.
- [Raw Rust Tokens Module](${origin}/desktop/tinku.rs): Módulo Rust tipado con SemanticPalette y test unitario WCAG AA listo para descargar.
- [AI Implementation Guidelines](${origin}/desktop/AI-GUIDELINES.md): Especificación técnica en Markdown para implementar temas, estados, barra integrada de 46 px y widgets en Rust + iced 0.14.
- [Tinku Labs Rust Skills](https://github.com/tinkulabs/tinkulabs-rust-skills): Agent Skills oficiales (rust-project-structuring para inicializar el workspace desktop/engine/platform y tinku-iced-ui para pantallas Iced).
- [Official Bear Mark SVG](${origin}/images/tinku-bear.svg): Isotipo vectorial oficial del oso de anteojos.

## Global Base Variables

${baseLines}

## Brand Scale (0–9, primaryShade: 6)

${brandLines}

## Neutral Dark Scale (0–9, Tinku Pure Black)

${darkLines}

## Definitive Semantic Tokens (Light vs Dark)

${semanticLines}

## Mandatory AI Implementation Rules

${ruleLines}

## Forbidden Colors on General Dark Surfaces

${forbiddenLines}

## Geometry, Typography & Icons

- UI Font: Inter (Windows fallback: Segoe UI) with tabular-nums on counters/metrics.
- Brand Product Signature Font: Poppins Bold.
- Logical Spacing (base 4): 4, 8, 12, 16, 24, 32 px.
- Corner Radius: 6, 8, 12, 16 px.
- Control Heights: 28 px (compact), 34 px (comfortable default), 40 px (large).
- Icons: Tabler Icons Outline, stroke 1.75, sizes 16 / 20 / 24 px, colored via semantic token --icon (tinku::icon_hex).
- Motion: 140 ms button press, 180 ms toast, 220 ms panel entrance with cubic-bezier(0.2, 0, 0, 1); jump immediately to final state when reduced motion is active.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
