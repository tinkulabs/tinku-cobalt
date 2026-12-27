import type { APIRoute } from 'astro';
import { aiMandatoryRules, forbiddenDarkSurfaceColors } from '../../data/tokens';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : 'https://design.tinkulabs.com';
  const forbiddenLines = forbiddenDarkSurfaceColors.map((f) => `- ${f.hex}: ${f.reason}`).join('\n');
  const ruleLines = aiMandatoryRules.map((rule) => `- ${rule}`).join('\n');

  const body = `# Tinku Mobile (Tinku Cobalt · Pure Black) — Tinku Labs

> Especificación para agentes IA al diseñar o implementar aplicaciones móviles nativas o multiplataforma de Tinku Labs (iOS y Android). Comparte el 100 % de la paleta Tinku Cobalt + Pure Black con Desktop y Web, pero aplica ergonomía táctil de una mano.

## Canonical Resources

- [Color y contraste](${origin}/color): Paleta global y validación WCAG AA.
- [Design Tokens JSON](${origin}/design-tokens.json): Fuente única de verdad cromática para Desktop, Web y Mobile.
- [Official Brand Vector Mark](${origin}/images/tinku-bear.svg): Isotipo oficial del oso de anteojos (usar solo la cabeza sin texto en barras e íconos móviles).
- [Mobile Identity Guide](${origin}/identidad#mobile): Íconos adaptativos (Android safe zone 66 %), splash screen y navegación táctil.

## Mobile Touch Ergonomics (How Mobile Differs from Desktop & Web)

- Touch Targets: Minimum 44 × 44 pt (iOS) / 48 × 48 dp (Android). Never use Desktop's 28–34 px dense heights.
- Primary Navigation: Bottom tab bar (3 to 5 destinations) reachable with one thumb, respecting OS safe areas.
- Panels & Properties: Draggable bottom sheets and stacked full-screen views; never use Desktop side inspectors.
- Brand Signature: Use the spectacled bear head alone without wordmark in compact mobile bars; keep app launcher names <= 12 characters (e.g. "Tinku PDF").
- Dark Mode OLED: usa --background y --canvas para el fondo y el lienzo, --surface para tarjetas y sheets, y --raised para sheets elevadas. Usa --primary para la acción principal y --ai para cámara/OCR con IA.

## Reglas cromáticas compartidas

${ruleLines}

## Forbidden Colors on General Dark Surfaces

${forbiddenLines}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
