import type { APIRoute } from 'astro';
import { forbiddenDarkSurfaceColors } from '../../data/tokens';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : 'https://design.tinkulabs.com';
  const forbiddenLines = forbiddenDarkSurfaceColors.map((f) => `- ${f.hex}: ${f.reason}`).join('\n');

  const body = `# Tinku Mobile (Tinku Cobalt · Pure Black) — Tinku Labs

> Especificación para agentes IA al diseñar o implementar aplicaciones móviles nativas o multiplataforma de Tinku Labs (iOS y Android). Comparte el 100 % de la paleta Tinku Cobalt + Pure Black con Desktop y Web, pero aplica ergonomía táctil de una mano.

## Canonical Resources

- [Design Tokens JSON](${origin}/desktop/design-tokens.json): Fuente única de verdad cromática (Pure Black OLED #000000 en Dark y #F7F8FA / #FFFFFF en Light).
- [Official Brand Vector Mark](${origin}/images/tinku-bear.svg): Isotipo oficial del oso de anteojos (usar solo la cabeza sin texto en barras e íconos móviles).
- [Mobile Identity Guide](${origin}/identidad#mobile): Íconos adaptativos (Android safe zone 66 %), splash screen y navegación táctil.

## Mobile Touch Ergonomics (How Mobile Differs from Desktop & Web)

- Touch Targets: Minimum 44 × 44 pt (iOS) / 48 × 48 dp (Android). Never use Desktop's 28–34 px dense heights.
- Primary Navigation: Bottom tab bar (3 to 5 destinations) reachable with one thumb, respecting OS safe areas.
- Panels & Properties: Draggable bottom sheets and stacked full-screen views; never use Desktop side inspectors.
- Brand Signature: Use the spectacled bear head alone without wordmark in compact mobile bars; keep app launcher names <= 12 characters (e.g. "Tinku PDF").
- Dark Mode OLED: Root background and canvas must be Pure Black #000000, cards/sheets #101010, elevated sheets #191919, dividers #292929, primary action Cobalt #2455E6, AI camera/OCR tools Glacier #73DCFF.

## Forbidden Colors on General Dark Surfaces

${forbiddenLines}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
