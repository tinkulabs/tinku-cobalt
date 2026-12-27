import rawDesignTokens from '../../design-tokens.json';

export interface ThemeColors {
  background: string;
  surface: string;
  raised: string;
  toolbar: string;
  sidebar: string;
  canvas: string;
  line: string;
  lineStrong: string;
  surfaceHover: string;
  surfacePressed: string;
  ink: string;
  muted: string;
  icon: string;
  accent: string;
  selected: string;
  selectedInk: string;
  focus: string;
  track: string;
  disabled: string;
  navActive: string;
  navActiveInk: string;
  navHover: string;
  navInk: string;
  primary: string;
  primaryHover: string;
  primaryPressed: string;
  onPrimary: string;
  ai: string;
  aiSurface: string;
  aiBorder: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
}

export interface ScaleStep {
  index: number;
  token: string;
  hex: string;
  rgb: [number, number, number];
  usage?: string;
  badge?: string;
}

export interface BaseColorToken {
  name: string;
  variable: string;
  key: string;
  hex: string;
  rgb: [number, number, number];
  note: string;
}

export interface SemanticPairToken {
  variable: string;
  key: keyof ThemeColors;
  rustConst: string;
  label: string;
  light: string;
  dark: string;
}

export interface ForbiddenDarkColor {
  hex: string;
  reason: string;
}

export interface TokenDefinition {
  colors: {
    dark: ThemeColors;
    light: ThemeColors;
  };
  scales: {
    brand: ScaleStep[];
    dark: ScaleStep[];
  };
  primaryColor: 'brand';
  primaryShade: 6;
  brand: [string, string, string, string];
  font: string;
  wordmark: string;
  sizes: {
    space: number[];
    radius: number[];
    control: number[];
    icon: number[];
    type: number[];
  };
}

export const designTokens = rawDesignTokens;

export const baseColors: BaseColorToken[] = rawDesignTokens.base.map((item) => ({
  ...item,
  rgb: item.rgb as [number, number, number],
}));

export const brandScale: ScaleStep[] = rawDesignTokens.scales.brand.map((step) => ({
  ...step,
  rgb: step.rgb as [number, number, number],
}));

export const darkScale: ScaleStep[] = rawDesignTokens.scales.dark.map((step) => ({
  ...step,
  rgb: step.rgb as [number, number, number],
}));

export const semanticGroups: {
  surfaces: SemanticPairToken[];
  textAndInteraction: SemanticPairToken[];
  navigation: SemanticPairToken[];
  primaryButtons: SemanticPairToken[];
  aiAndStatus: SemanticPairToken[];
} = {
  surfaces: rawDesignTokens.semantic.surfaces as SemanticPairToken[],
  textAndInteraction: rawDesignTokens.semantic.textAndInteraction as SemanticPairToken[],
  navigation: rawDesignTokens.semantic.navigation as SemanticPairToken[],
  primaryButtons: rawDesignTokens.semantic.primaryButtons as SemanticPairToken[],
  aiAndStatus: rawDesignTokens.semantic.aiAndStatus as SemanticPairToken[],
};

export const allSemanticTokens: SemanticPairToken[] = [
  ...semanticGroups.surfaces,
  ...semanticGroups.textAndInteraction,
  ...semanticGroups.navigation,
  ...semanticGroups.primaryButtons,
  ...semanticGroups.aiAndStatus,
];

export const semanticTokenCount = allSemanticTokens.length;

export const aiMandatoryRules: string[] = rawDesignTokens.aiRules.mandatory;

export const forbiddenDarkSurfaceColors: ForbiddenDarkColor[] =
  rawDesignTokens.aiRules.forbiddenDarkSurfaceColors;

export function getContrastColor(hex: string): '#0B1019' | '#F5F7FA' {
  return getContrastRatio(hex, '#0B1019') >= getContrastRatio(hex, '#F5F7FA') ? '#0B1019' : '#F5F7FA';
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const clean = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((offset) => {
      const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(hexA);
  const l2 = lum(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export const tokens: TokenDefinition = {
  colors: {
    dark: rawDesignTokens.themes.dark,
    light: rawDesignTokens.themes.light,
  },
  scales: {
    brand: brandScale,
    dark: darkScale,
  },
  primaryColor: 'brand',
  primaryShade: 6,
  brand: ['#0B1019', '#F4F1E9', '#2455E6', '#73DCFF'],
  font: rawDesignTokens.typography.uiFont,
  wordmark: rawDesignTokens.typography.brandWordmarkFont,
  sizes: {
    space: rawDesignTokens.geometry.space,
    radius: rawDesignTokens.geometry.radius,
    control: rawDesignTokens.geometry.controlHeights,
    icon: rawDesignTokens.geometry.iconSizes,
    type: rawDesignTokens.typography.scale.map((row) => row.size),
  },
};

export const brandSwatches = [
  {
    name: 'Obsidiana',
    token: 'brand.obsidian',
    hex: '#0B1019',
    foreground: '#F4F1E9',
    usage: 'Color corporativo oscuro, texto principal en modo Light, casaca técnica y firma sobre Sillar.',
  },
  {
    name: 'Blanco Sillar',
    token: 'brand.sillar',
    hex: '#F4F1E9',
    foreground: '#0B1019',
    usage: 'Papel cálido de documentos, bordado sobre Obsidiana, polo textil y CTAs sobre Cobalto.',
  },
  {
    name: 'Azul Cobalto',
    token: 'brand.cobalt',
    hex: '#2455E6',
    foreground: '#F4F1E9',
    usage: 'Isotipo oficial, acción principal del sistema (primaryShade: 6), etiquetas tejidas y patrón Encuentro.',
  },
  {
    name: 'Cian Glaciar',
    token: 'brand.glacier_ai',
    hex: '#73DCFF',
    foreground: '#0B1019',
    usage: 'Identifica exclusivamente la asistencia y herramientas de Inteligencia Artificial.',
  },
];

export const desktopTypeScale = rawDesignTokens.typography.scale;

export const figmaUrl = 'https://www.figma.com/design/FO1xFncBaWnslE36r6wbCk';

export const encuentroPaths = Array.from({ length: 9 }, (_, index) => {
  const radius = 104 + index * 21;
  const bridge = 20 + index * 17;
  const top = 300 - radius;
  const bottom = 300 + radius;
  return `M 274 ${top} C 403 ${top} 417 ${300 - bridge} 500 ${300 - bridge}
    S 597 ${top} 726 ${top} A ${radius} ${radius} 0 0 1 726 ${bottom}
    C 597 ${bottom} 583 ${300 + bridge} 500 ${300 + bridge}
    S 403 ${bottom} 274 ${bottom} A ${radius} ${radius} 0 0 1 274 ${top} Z`;
});

export function buildEncuentroSvg(bg = '#2455E6', fg = '#F4F1E9'): string {
  const lines = encuentroPaths.map((path) => `<path d="${path}"/>`).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600">
    <title>Encuentro (Anteojos) · Tinku Labs</title>
    <rect width="1000" height="600" fill="${bg}"/>
    <g fill="none" stroke="${fg}" stroke-width="3">${lines}</g>
  </svg>`;
}

export const bearTopographyPaths: string[] = [
  'M255 89 C239 89 223 91 208 96 C195 60 165 36 125 36 C74 36 33 80 33 131 C33 156 43 179 60 195 C42 235 25 270 25 300 C25 320 31 338 43 355 C56 374 71 394 85 410 C93 420 101 428 109 436 C115 442 121 447 128 451 C135 455 143 459 151 461 C162 464 175 464 191 464 C212 464 233 464 255 464 C277 464 298 464 319 464 C335 464 348 464 359 461 C367 459 375 455 382 451 C389 447 395 442 401 436 C409 428 417 420 425 410 C439 394 454 374 467 355 C479 338 485 320 485 300 C485 270 468 235 450 195 C467 179 477 156 477 131 C477 80 436 36 385 36 C345 36 315 60 302 96 C287 91 271 89 255 89 Z',
  'M255 101.55556 C239.78 101.56 224.56 103.33 210.22 107.78 C197.22 73.56 168.22 50.78 129.89 50.78 C82.56 50.78 44.22 90.67 42.78 137.44 C41.89 160.56 50.11 182.11 64.78 197.56 C47.89 235.78 33.33 269.89 35 298.67 C36 317.67 42.67 334.67 54.89 350.22 C67.67 367.44 82.22 385.22 95.89 399.22 C103.89 407.89 111.89 414.67 119.78 421.33 C125.78 426.22 131.67 431.33 137.89 436 C144.11 441.78 150.11 447.78 156.67 451.44 C165.89 456.11 178.56 457.67 194.78 457.67 C214.56 457.67 234.33 457.67 255 457.67 C275.67 457.67 295.44 457.67 315.22 457.67 C331.44 457.67 344.11 456.11 353.33 451.44 C359.89 447.78 365.89 441.78 372.11 436 C378.33 431.33 384.22 426.22 390.22 421.33 C398.11 414.67 406.11 407.89 414.11 399.22 C427.78 385.22 442.33 367.44 455.11 350.22 C467.33 334.67 474 317.67 475 298.67 C476.67 269.89 462.11 235.78 445.22 197.56 C459.89 182.11 468.11 160.56 467.22 137.44 C465.78 90.67 427.44 50.78 380.11 50.78 C341.78 50.78 312.78 73.56 299.78 107.78 C285.44 103.33 270.22 101.56 255 101.55556 Z',
  'M255 114.11111 C240.56 114.11 226.11 115.67 212.44 119.56 C199.44 87.11 171.44 65.56 134.78 65.56 C91.11 65.56 55.44 101.33 52.56 143.89 C50.78 165.11 57.22 185.22 69.56 200.11 C53.78 236.56 41.67 269.78 45 297.33 C47 315.33 54.33 331.33 66.78 345.44 C79.33 360.89 93.44 376.44 106.78 388.44 C114.78 395.78 122.78 401.33 130.56 406.67 C136.56 410.44 142.33 415.67 147.78 421 C153.22 428.56 157.22 436.56 162.33 441.89 C169.78 448.22 182.11 451.33 198.56 451.33 C217.11 451.33 235.67 451.33 255 451.33 C274.33 451.33 292.89 451.33 311.44 451.33 C327.89 451.33 340.22 448.22 347.67 441.89 C352.78 436.56 356.78 428.56 362.22 421 C367.67 415.67 373.44 410.44 379.44 406.67 C387.22 401.33 395.22 395.78 403.22 388.44 C416.56 376.44 430.67 360.89 443.22 345.44 C455.67 331.33 463 315.33 465 297.33 C468.33 269.78 456.22 236.56 440.44 200.11 C452.78 185.22 459.22 165.11 457.44 143.89 C454.56 101.33 418.89 65.56 375.22 65.56 C338.56 65.56 310.56 87.11 297.56 119.56 C283.89 115.67 269.44 114.11 255 114.11111 Z',
  'M255 126.66667 C241.33 126.67 227.67 128 214.67 131.33 C201.67 100.67 174.67 80.33 139.67 80.33 C99.67 80.33 66.67 112 62.33 150.33 C59.67 169.67 64.33 188.33 74.33 202.67 C59.67 237.33 50 269.67 55 296 C58 313 66 328 78.67 340.67 C91 354.33 104.67 367.67 117.67 377.67 C125.67 383.67 133.67 388 141.33 392 C147.33 394.67 153 400 157.67 406 C162.33 415.33 164.33 425.33 168 432.33 C173.67 440.33 185.67 445 202.33 445 C219.67 445 237 445 255 445 C273 445 290.33 445 307.67 445 C324.33 445 336.33 440.33 342 432.33 C345.67 425.33 347.67 415.33 352.33 406 C357 400 362.67 394.67 368.67 392 C376.33 388 384.33 383.67 392.33 377.67 C405.33 367.67 419 354.33 431.33 340.67 C444 328 452 313 455 296 C460 269.67 450.33 237.33 435.67 202.67 C445.67 188.33 450.33 169.67 447.67 150.33 C443.33 112 410.33 80.33 370.33 80.33 C335.33 80.33 308.33 100.67 295.33 131.33 C282.33 128 268.67 126.67 255 126.66667 Z',
  'M255 139.22222 C242.11 139.22 229.22 140.33 216.89 143.11 C203.89 114.22 177.89 95.11 144.56 95.11 C108.22 95.11 77.89 122.67 72.11 156.78 C68.56 174.22 71.44 191.44 79.11 205.22 C65.56 238.11 58.33 269.56 65 294.67 C69 310.67 77.67 324.67 90.56 335.89 C102.67 347.78 115.89 358.89 128.56 366.89 C136.56 371.56 144.56 374.67 152.11 377.33 C158.11 378.89 163.67 384.33 167.56 391 C171.44 402.11 171.44 414.11 173.67 422.78 C177.56 432.44 189.22 438.67 206.11 438.67 C222.22 438.67 238.33 438.67 255 438.67 C271.67 438.67 287.78 438.67 303.89 438.67 C320.78 438.67 332.44 432.44 336.33 422.78 C338.56 414.11 338.56 402.11 342.44 391 C346.33 384.33 351.89 378.89 357.89 377.33 C365.44 374.67 373.44 371.56 381.44 366.89 C394.11 358.89 407.33 347.78 419.44 335.89 C432.33 324.67 441 310.67 445 294.67 C451.67 269.56 444.44 238.11 430.89 205.22 C438.56 191.44 441.44 174.22 437.89 156.78 C432.11 122.67 401.78 95.11 365.44 95.11 C332.11 95.11 306.11 114.22 293.11 143.11 C280.78 140.33 267.89 139.22 255 139.22222 Z',
  'M255 151.77778 C242.89 151.78 230.78 152.67 219.11 154.89 C206.11 127.78 181.11 109.89 149.44 109.89 C116.78 109.89 89.11 133.33 81.89 163.22 C77.44 178.78 78.56 194.56 83.89 207.78 C71.44 238.89 66.67 269.44 75 293.33 C80 308.33 89.33 321.33 102.44 331.11 C114.33 341.22 127.11 350.11 139.44 356.11 C147.44 359.44 155.44 361.33 162.89 362.67 C168.89 363.11 174.33 368.67 177.44 376 C180.56 388.89 178.56 402.89 179.33 413.22 C181.44 424.56 192.78 432.33 209.89 432.33 C224.78 432.33 239.67 432.33 255 432.33 C270.33 432.33 285.22 432.33 300.11 432.33 C317.22 432.33 328.56 424.56 330.67 413.22 C331.44 402.89 329.44 388.89 332.56 376 C335.67 368.67 341.11 363.11 347.11 362.67 C354.56 361.33 362.56 359.44 370.56 356.11 C382.89 350.11 395.67 341.22 407.56 331.11 C420.67 321.33 430 308.33 435 293.33 C443.33 269.44 438.56 238.89 426.11 207.78 C431.44 194.56 432.56 178.78 428.11 163.22 C420.89 133.33 393.22 109.89 360.56 109.89 C328.89 109.89 303.89 127.78 290.89 154.89 C279.22 152.67 267.11 151.78 255 151.77778 Z',
  'M255 164.33333 C243.67 164.33 232.33 165 221.33 166.67 C208.33 141.33 184.33 124.67 154.33 124.67 C125.33 124.67 100.33 144 91.67 169.67 C86.33 183.33 85.67 197.67 88.67 210.33 C77.33 239.67 75 269.33 85 292 C91 306 101 318 114.33 326.33 C126 334.67 138.33 341.33 150.33 345.33 C158.33 347.33 166.33 348 173.67 348 C179.67 347.33 185 353 187.33 361 C189.67 375.67 185.67 391.67 185 403.67 C185.33 416.67 196.33 426 213.67 426 C227.33 426 241 426 255 426 C269 426 282.67 426 296.33 426 C313.67 426 324.67 416.67 325 403.67 C324.33 391.67 320.33 375.67 322.67 361 C325 353 330.33 347.33 336.33 348 C343.67 348 351.67 347.33 359.67 345.33 C371.67 341.33 384 334.67 395.67 326.33 C409 318 419 306 425 292 C435 269.33 432.67 239.67 421.33 210.33 C424.33 197.67 423.67 183.33 418.33 169.67 C409.67 144 384.67 124.67 355.67 124.67 C325.67 124.67 301.67 141.33 288.67 166.67 C277.67 165 266.33 164.33 255 164.33333 Z',
  'M255 176.88889 C244.44 176.89 233.89 177.33 223.56 178.44 C210.56 154.89 187.56 139.44 159.22 139.44 C133.89 139.44 111.56 154.67 101.44 176.11 C95.22 187.89 92.78 200.78 93.44 212.89 C83.22 240.44 83.33 269.22 95 290.67 C102 303.67 112.67 314.67 126.22 321.56 C137.67 328.11 149.56 332.56 161.22 334.56 C169.22 335.22 177.22 334.67 184.44 333.33 C190.44 331.56 195.67 337.33 197.22 346 C198.78 362.44 192.78 380.44 190.67 394.11 C189.22 408.78 199.89 419.67 217.44 419.67 C229.89 419.67 242.33 419.67 255 419.67 C267.67 419.67 280.11 419.67 292.56 419.67 C310.11 419.67 320.78 408.78 319.33 394.11 C317.22 380.44 311.22 362.44 312.78 346 C314.33 337.33 319.56 331.56 325.56 333.33 C332.78 334.67 340.78 335.22 348.78 334.56 C360.44 332.56 372.33 328.11 383.78 321.56 C397.33 314.67 408 303.67 415 290.67 C426.67 269.22 426.78 240.44 416.56 212.89 C417.22 200.78 414.78 187.89 408.56 176.11 C398.44 154.67 376.11 139.44 350.78 139.44 C322.44 139.44 299.44 154.89 286.44 178.44 C276.11 177.33 265.56 176.89 255 176.88889 Z',
  'M255 189.44444 C245.22 189.44 235.44 189.67 225.78 190.22 C212.78 168.44 190.78 154.22 164.11 154.22 C142.44 154.22 122.78 165.33 111.22 182.56 C104.11 192.44 99.89 203.89 98.22 215.44 C89.11 241.22 91.67 269.11 105 289.33 C113 301.33 124.33 311.33 138.11 316.78 C149.33 321.56 160.78 323.78 172.11 323.78 C180.11 323.11 188.11 321.33 195.22 318.67 C201.22 315.78 206.33 321.67 207.11 331 C207.89 349.22 199.89 369.22 196.33 384.56 C193.11 400.89 203.44 413.33 221.22 413.33 C232.44 413.33 243.67 413.33 255 413.33 C266.33 413.33 277.56 413.33 288.78 413.33 C306.56 413.33 316.89 400.89 313.67 384.56 C310.11 369.22 302.11 349.22 302.89 331 C303.67 321.67 308.78 315.78 314.78 318.67 C321.89 321.33 329.89 323.11 337.89 323.78 C349.22 323.78 360.67 321.56 371.89 316.78 C385.67 311.33 397 301.33 405 289.33 C418.33 269.11 420.89 241.22 411.78 215.44 C410.11 203.89 405.89 192.44 398.78 182.56 C387.22 165.33 367.56 154.22 345.89 154.22 C319.22 154.22 297.22 168.44 284.22 190.22 C274.56 189.67 264.78 189.44 255 189.44444 Z',
  'M255 202 C246 202 237 202 228 202 C215 182 194 169 169 169 C151 169 134 176 121 189 C113 197 107 207 103 218 C95 242 100 269 115 288 C124 299 136 308 150 312 C161 315 172 315 183 313 C191 311 199 308 206 304 C212 300 217 306 217 316 C217 336 207 358 202 375 C197 393 207 407 225 407 C235 407 245 407 255 407 C265 407 275 407 285 407 C303 407 313 393 308 375 C303 358 293 336 293 316 C293 306 298 300 304 304 C311 308 319 311 327 313 C338 315 349 315 360 312 C374 308 386 299 395 288 C410 269 415 242 407 218 C403 207 397 197 389 189 C376 176 359 169 341 169 C316 169 295 182 282 202 C273 202 264 202 255 202 Z',
];

export function buildBearTopographySvg(bg = '#2455E6', fg = '#F4F1E9'): string {
  const lines = bearTopographyPaths.map((path) => `<path d="${path}"/>`).join('\n');
  const bgRect = bg === 'none' ? '' : `<rect x="-245" y="-50" width="1000" height="600" fill="${bg}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="-245 -50 1000 600">
    <title>Relieve Topográfico del Oso · Tinku Labs</title>
    ${bgRect}
    <g fill="none" stroke="${fg}" stroke-width="1.65" stroke-linejoin="round">${lines}</g>
  </svg>`;
}

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `[${r}, ${g}, ${b}]`;
}

function camelToSnake(value: string): string {
  return value.replace(/([A-Z])/g, '_$1').toLowerCase();
}

export function generateRustTokensModule(): string {
  const formatThemeMod = (mode: 'dark' | 'light') => {
    const entries = allSemanticTokens
      .map(
        (token) =>
          `    pub const ${token.rustConst}: [u8; 3] = ${hexToRgbTuple(token[mode])}; // ${token[mode]} (${token.variable})`
      )
      .join('\n');
    const iconHex = tokens.colors[mode].icon;
    const inkHex = tokens.colors[mode].ink;
    return `pub mod ${mode} {\n${entries}\n    pub const ICON_HEX: &str = "${iconHex}";\n    pub const INK_HEX: &str = "${inkHex}";\n}`;
  };

  const formatScale = (constName: string, steps: ScaleStep[]) => {
    const entries = steps
      .map((s) => {
        const meta = [s.badge, s.usage].filter(Boolean).join(' · ');
        return `        ${hexToRgbTuple(s.hex)}, // ${s.index}: ${s.hex}${meta ? ` (${meta})` : ''}`;
      })
      .join('\n');
    return `    pub const ${constName}: [[u8; 3]; 10] = [\n${entries}\n    ];`;
  };

  const paletteStructFields = allSemanticTokens
    .map((token) => `    pub ${camelToSnake(token.key)}: Color,`)
    .join('\n');

  const formatPaletteInit = (mode: 'dark' | 'light') =>
    allSemanticTokens
      .map((token) => `            ${camelToSnake(token.key)}: rgb(${mode}::${token.rustConst}),`)
      .join('\n');

  return `//! Tinku Labs · Tinku Cobalt Desktop (Variante Tinku Pure Black)
//! Paleta global de https://design.tinkulabs.com/design-tokens.json para Rust + iced 0.14.
//! Prohibido escribir colores HEX directamente en las vistas: consume siempre SemanticPalette.

use iced::Color;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum ThemeMode {
    #[default]
    Dark,
    Light,
}

#[inline]
pub fn rgb([r, g, b]: [u8; 3]) -> Color {
    Color::from_rgb8(r, g, b)
}

pub mod brand {
    pub const OBSIDIANA: [u8; 3]     = [11, 16, 25];    // #0B1019 (Texto Light / Marca)
    pub const PURE_BLACK: [u8; 3]    = [0, 0, 0];       // #000000 (Fondo principal Dark)
    pub const BLANCO_SILLAR: [u8; 3] = [244, 241, 233]; // #F4F1E9 (Papel / Neutro cálido)
    pub const AZUL_COBALTO: [u8; 3]  = [36, 85, 230];   // #2455E6 (Acción principal)
    pub const CIAN_GLACIAR: [u8; 3]  = [115, 220, 255]; // #73DCFF (Acento IA)
    pub const HOVER: [u8; 3]         = [53, 101, 237];  // #3565ED (Hover primario)
    pub const PRESSED: [u8; 3]       = [25, 62, 188];   // #193EBC (Pressed primario)
    pub const PRIMARY_SHADE: usize   = 6;

${formatScale('BRAND_SCALE', brandScale)}

${formatScale('DARK_SCALE', darkScale)}
}

${formatThemeMod('dark')}

${formatThemeMod('light')}

#[derive(Debug, Clone, Copy)]
pub struct SemanticPalette {
${paletteStructFields}
}

pub fn palette(mode: ThemeMode) -> SemanticPalette {
    match mode {
        ThemeMode::Dark => SemanticPalette {
${formatPaletteInit('dark')}
        },
        ThemeMode::Light => SemanticPalette {
${formatPaletteInit('light')}
        },
    }
}

pub fn icon_hex(mode: ThemeMode) -> &'static str {
    match mode {
        ThemeMode::Dark => dark::ICON_HEX,
        ThemeMode::Light => light::ICON_HEX,
    }
}

pub mod sizes {
    pub const SPACE: [f32; 6]             = [4.0, 8.0, 12.0, 16.0, 24.0, 32.0];
    pub const RADIUS: [f32; 4]            = [6.0, 8.0, 12.0, 16.0];
    pub const CONTROL: [f32; 3]           = [28.0, 34.0, 40.0];
    pub const ICON: [f32; 3]              = [16.0, 20.0, 24.0];
    pub const HEADER_HEIGHT: f32          = 46.0;
    pub const WINDOW_ACTION_WIDTH: f32    = 44.0;
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wcag_aa_contrast_contract() {
        for mode in [ThemeMode::Dark, ThemeMode::Light] {
            let t = palette(mode);
            for bg in [t.background, t.toolbar, t.surface, t.raised, t.surface_hover, t.surface_pressed] {
                for fg in [t.ink, t.muted, t.icon, t.danger] {
                    assert!(fg.relative_contrast(bg) >= 4.5);
                }
                assert!(t.focus.relative_contrast(bg) >= 3.0);
            }
            assert!(t.on_primary.relative_contrast(t.primary) >= 4.5);
            assert!(t.nav_active_ink.relative_contrast(t.nav_active) >= 4.5);
            assert!(t.ai.relative_contrast(t.ai_surface) >= 4.5);
        }
    }
}
`;
}

export function generateWebPaletteCss(): string {
  const baseVars = baseColors.map((c) => `  ${c.variable}: ${c.hex};`).join('\n');
  const brandVars = brandScale.map((s) => `  --brand-${s.index}: ${s.hex};`).join('\n');
  const darkVars = darkScale.map((s) => `  --dark-${s.index}: ${s.hex};`).join('\n');
  const darkSemantic = allSemanticTokens.map((t) => `  ${t.variable}: ${t.dark};`).join('\n');
  const lightSemantic = allSemanticTokens.map((t) => `  ${t.variable}: ${t.light};`).join('\n');
  return `:root {
${baseVars}

  /* Escala Brand (0–9) · primaryShade: 6 */
${brandVars}

  /* Escala Dark Neutral (0–9) · Tinku Pure Black */
${darkVars}
}

:root,
[data-theme="dark"],
[data-mantine-color-scheme="dark"] {
${darkSemantic}
  --hover: var(--primary-hover);
  --pressed: var(--primary-pressed);
  color-scheme: dark;
}

[data-theme="light"],
[data-mantine-color-scheme="light"] {
${lightSemantic}
  --hover: var(--primary-hover);
  --pressed: var(--primary-pressed);
  color-scheme: light;
}
`;
}

export function generateWebTokensCss(): string {
  const themeInline = allSemanticTokens
    .map((t) => `  --color-${t.variable.slice(2)}: var(${t.variable});`)
    .join('\n');

  return `/* Tinku Labs · Tinku Cobalt & Tinku Pure Black — Web Tokens (Tailwind CSS v4)
 * Fuente única derivada de https://design.tinkulabs.com/design-tokens.json
 * Misma paleta semántica que Desktop y Mobile; aplica geometría editorial Web (38–44 px).
 * Bordes: border-line / border-default-border en reposo, hover:border-line-strong al pasar el puntero.
 */
@import "tailwindcss";

@theme inline {
${themeInline}
  --color-default-border: var(--line);
  --color-obsidian: var(--obsidian);
  --color-pure-black: var(--pure-black);
  --color-sillar: var(--sillar);
  --color-glacier: var(--glacier);
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-brand: "Poppins", "Inter", system-ui, sans-serif;
}

@layer base {
  *, ::before, ::after, ::backdrop, ::file-selector-button {
    border-color: var(--line);
  }
}

${generateWebPaletteCss()}`;
}

export const mantineBorderCss = `:root[data-mantine-color-scheme] {
  --mantine-color-default-border: var(--line);
}

[data-mantine-color-scheme] :is(.mantine-Paper-root, .mantine-Card-root) {
  --paper-border-color: var(--line);
}

[data-mantine-color-scheme] .mantine-Input-wrapper[data-variant="default"]:not([data-error], [data-success]) {
  --input-bd: var(--line);
  --input-bd-focus: var(--focus);
}

[data-mantine-color-scheme] .mantine-Popover-dropdown {
  --popover-border-color: var(--line);
}

[data-mantine-color-scheme] .mantine-AppShell-root {
  --app-shell-border-color: var(--line);
}

[data-mantine-color-scheme] .mantine-Table-table {
  --table-border-color: var(--line);
}`;

export interface PlatformErgonomicsRow {
  dimension: string;
  desktop: string;
  web: string;
  mobile: string;
}

export const platformErgonomicsMatrix: PlatformErgonomicsRow[] = [
  {
    dimension: 'Paleta y semántica',
    desktop: 'Compartida: SemanticPalette en Rust',
    web: `Compartida: ${semanticTokenCount} tokens vía variables CSS y Tailwind v4 (@theme)`,
    mobile: 'Compartida: mismos tokens Light y Dark (Pure Black OLED)',
  },
  {
    dimension: 'Altura de controles',
    desktop: 'Precisión compacta: 34 px cómoda / 28 px compacta',
    web: 'Editorial y SaaS: 38–44 px con mayor aire interno',
    mobile: 'Ergonomía táctil a una mano: ≥ 44 pt (iOS) / 48 dp (Android)',
  },
  {
    dimension: 'Marco y navegación',
    desktop: 'Barra superior integrada de 46 px + controles de ventana Windows (44×46 px)',
    web: 'Header sticky con subrayado deslizante de 2 px y portadas con patrón Encuentro',
    mobile: 'Barra inferior (bottom tab bar) de 3–5 destinos + respeto de safe areas',
  },
  {
    dimension: 'Paneles y contenedores',
    desktop: 'Split views e inspectores laterales fijos (sidebar) junto al lienzo (canvas)',
    web: 'Grillas anchas (1240 px), tarjetas editoriales, tablas y diálogos modales',
    mobile: 'Bottom sheets arrastrables y vistas apiladas; sin inspectores laterales',
  },
  {
    dimension: 'Artefactos para IA',
    desktop: '/desktop/tinku.rs · tinkulabs-rust-skills',
    web: '/web/tokens.css · /web/llms.txt',
    mobile: '/mobile/llms.txt',
  },
];

export const rustSvgSnippet = `use std::sync::LazyLock;
use iced::widget::svg;
use crate::tinku::{ThemeMode, palette};

static DOWNLOAD: LazyLock<svg::Handle> = LazyLock::new(|| {
    svg::Handle::from_memory(include_bytes!("../../../assets/icons/download.svg").as_slice())
});

pub fn toolbar_icon(mode: ThemeMode) -> svg::Svg<'static> {
    let tint = palette(mode).icon; // --icon (#E4E4E7 Dark / #526176 Light)
    svg::Svg::new((*DOWNLOAD).clone())
        .width(16)
        .height(16)
        .style(move |_, _| svg::Style { color: Some(tint) })
}`;

export const rustUsageSnippet = `mod tinku;

use iced::widget::{button, container};
use iced::{Background, Border};
use tinku::{ThemeMode, palette};

pub fn primary_button(mode: ThemeMode, status: button::Status) -> button::Style {
    let t = palette(mode);
    let (bg, fg) = match status {
        button::Status::Hovered => (t.primary_hover, t.on_primary),
        button::Status::Pressed => (t.primary_pressed, t.on_primary),
        button::Status::Disabled => (t.raised, t.disabled),
        button::Status::Active => (t.primary, t.on_primary),
    };
    button::Style {
        background: Some(Background::Color(bg)),
        text_color: fg,
        border: Border { radius: 8.0.into(), ..Border::default() },
        ..button::Style::default()
    }
}

pub fn nav_tab(mode: ThemeMode, active: bool, status: button::Status) -> button::Style {
    let t = palette(mode);
    let (bg, fg) = if active {
        (Some(Background::Color(t.nav_active)), t.nav_active_ink)
    } else if matches!(status, button::Status::Hovered | button::Status::Pressed) {
        (Some(Background::Color(t.nav_hover)), t.ink)
    } else {
        (None, t.nav_ink)
    };
    button::Style {
        background: bg,
        text_color: fg,
        border: Border { radius: 8.0.into(), ..Border::default() },
        ..button::Style::default()
    }
}

pub fn ai_panel(mode: ThemeMode) -> container::Style {
    let t = palette(mode);
    container::Style {
        background: Some(Background::Color(t.ai_surface)),
        text_color: Some(t.ink),
        border: Border {
            color: t.line,
            width: 1.0,
            radius: 12.0.into(),
        },
        ..container::Style::default()
    }
}`;
