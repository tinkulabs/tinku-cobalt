import type { APIRoute } from 'astro';
import { generateRustTokensModule } from '../../data/tokens';

export const GET: APIRoute = () =>
  new Response(generateRustTokensModule(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
