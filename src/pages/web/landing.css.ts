import type { APIRoute } from 'astro';
import inter400 from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
import inter500 from '@fontsource/inter/files/inter-latin-500-normal.woff2?url';
import inter600 from '@fontsource/inter/files/inter-latin-600-normal.woff2?url';
import poppins from '@fontsource/poppins/files/poppins-latin-700-normal.woff2?url';
import grotesk from '@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2?url';
import { generateWebPaletteCss } from '../../data/tokens';

const fonts = [
  ['Inter', 400, inter400],
  ['Inter', 500, inter500],
  ['Inter', 600, inter600],
  ['Poppins', 700, poppins],
  ['Space Grotesk', 700, grotesk],
].map(([family, weight, url]) => `@font-face {
  font-family: "${family}";
  font-weight: ${weight};
  font-display: swap;
  src: url("${url}") format("woff2");
}`).join('\n');

export const GET: APIRoute = () =>
  new Response(`${fonts}\n${generateWebPaletteCss()}`, {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
