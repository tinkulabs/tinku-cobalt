import type { APIRoute } from 'astro';
import aiGuidelinesMarkdown from '../../../AI-GUIDELINES.md?raw';

export const GET: APIRoute = () =>
  new Response(aiGuidelinesMarkdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
