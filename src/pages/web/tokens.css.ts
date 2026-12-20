import type { APIRoute } from 'astro';
import { generateWebTokensCss } from '../../data/tokens';

export const GET: APIRoute = () =>
  new Response(generateWebTokensCss(), {
    headers: {
      'Content-Type': 'text/css; charset=utf-8',
    },
  });
