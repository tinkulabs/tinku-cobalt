import type { APIRoute } from 'astro';
import { designTokens } from '../../data/tokens';

export const GET: APIRoute = () =>
  new Response(`${JSON.stringify(designTokens, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
