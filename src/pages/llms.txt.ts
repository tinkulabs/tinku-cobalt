import type { APIRoute } from 'astro';
import { aiMandatoryRules, semanticTokenCount } from '../data/tokens';

export const GET: APIRoute = ({ site }) => {
  const origin = site ? site.origin : 'https://design.tinkulabs.com';
  const ruleLines = aiMandatoryRules.map((rule) => `- ${rule}`).join('\n');

  const body = `# Tinku Cobalt Design System — Tinku Labs

> Sistema de diseño multiplataforma de Tinku Labs (Arequipa, Perú). Regla arquitectónica central: Desktop, Web y Mobile comparten el 100 % de la paleta cromática (Tinku Cobalt + variante oscura neutra Tinku Pure Black), pero diferencian estrictamente sus componentes y ergonomía según cada dispositivo.

## Shared Source of Truth & Brand Assets

- [Color y contraste](${origin}/color): Guía global para Desktop, Web y Mobile con validación WCAG AA y mapeo de bordes.
- [Design Tokens JSON](${origin}/design-tokens.json): Fuente única de verdad con variables base, escalas Brand/Dark 0–9 y los ${semanticTokenCount} tokens semánticos Light/Dark.
- [Official Bear Mark SVG](${origin}/images/tinku-bear.svg): Isotipo vectorial oficial del oso de anteojos de Tinku Labs.
- [Brand Identity Guide](${origin}/identidad): Identidad visual, física y reglas por plataforma.

## Reglas cromáticas obligatorias

${ruleLines}

## 1. Tinku Desktop (Active · Rust + iced 0.14)

- [Desktop LLM Specification](${origin}/desktop/llms.txt): Tokens, reglas obligatorias y geometría compacta (28/34 px, barra integrada de 46 px).
- [AI Implementation Guidelines](${origin}/desktop/AI-GUIDELINES.md): Mapeo exacto de estados, foco explícito por teclado y arquitectura Iced 0.14.
- [Raw Rust Tokens Module](${origin}/desktop/tinku.rs): Módulo Rust listo para copiar o descargar en crates/desktop/src/tinku.rs.
- [Tinku Labs Rust Agent Skills](https://github.com/tinkulabs/tinkulabs-rust-skills): Skills oficiales (rust-project-structuring y tinku-iced-ui) para inicializar y construir apps nativas en Rust + Iced.
- [Interactive Desktop Docs](${origin}/desktop): Prototipos Tinku PDF, Tinku Encoder y Tinku Stream.

## 2. Tinku Web (Astro + Tailwind CSS v4 + React)

- [Web LLM Specification](${origin}/web/llms.txt): Reglas editoriales y SaaS (controles de 38–44 px, subrayado deslizante de 2 px, grillas anchas).
- [Raw Tailwind v4 Tokens CSS](${origin}/web/tokens.css): Variables CSS y bloque @theme derivados de design-tokens.json.
- [Web · Landing](${origin}/web): Guía de composición, medidas y demostración interactiva.
- [Movimiento y narrativa de producto](${origin}/web/TINKU-WEB-MOTION.md): Escenas, resortes, parallax, SVG, móvil, accesibilidad y presentaciones.

## 3. Tinku Mobile (iOS & Android Touch)

- [Mobile LLM Specification](${origin}/mobile/llms.txt): Ergonomía táctil de una mano (objetivos >= 44 pt / 48 dp, bottom tabs, bottom sheets, Pure Black OLED #000000).
- [Mobile Platform Guide](${origin}/mobile): Especificación base y hoja de ruta Mobile.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
