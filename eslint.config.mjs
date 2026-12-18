import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['.astro/', 'dist/']),
  { files: ['*.mjs'], extends: [js.configs.recommended], languageOptions: { globals: { process: 'readonly' } } },
  { files: ['src/**/*.{ts,tsx}'], extends: [tseslint.configs.recommended] },
  ...astro.configs.recommended,
);
