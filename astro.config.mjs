import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL?.trim() || 'https://design.tinkulabs.com';

export default defineConfig({
  site,
  trailingSlash: 'never',
  prefetch: {
    prefetchAll: false,
  },
  redirects: {
    '/identidad/fisica': '/identidad#fisica',
    '/identidad/desktop': '/identidad#desktop',
    '/identidad/web': '/identidad#web',
    '/identidad/mobile': '/identidad#mobile',
    '/desktop/color': '/desktop#color',
    '/desktop/tipografia': '/desktop#tipografia',
    '/desktop/iconos': '/desktop#iconos',
    '/desktop/movimiento': '/desktop#movimiento',
    '/desktop/componentes': '/desktop#componentes',
    '/desktop/pdf': '/desktop#pdf',
    '/desktop/patrones': '/desktop#patrones',
    '/desktop/rust': '/desktop#rust',
    '/desktop/ai-rules': '/desktop#ai-rules',
    '/web/landing': '/web#landing',
  },
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
