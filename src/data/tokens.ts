export interface ThemeColors {
  bg: string;
  surface: string;
  raised: string;
  border: string;
  ink: string;
  muted: string;
  accent: string;
  selected: string;
  primary: string;
  hover: string;
  pressed: string;
  danger: string;
  focus: string;
  track: string;
  ai: string;
  aiSurface: string;
  success: string;
  warning: string;
  info: string;
}

export interface ScaleStep {
  index: number;
  hex: string;
  badge?: string;
}

export interface BaseColorToken {
  name: string;
  variable: string;
  hex: string;
  note: string;
}

export interface SemanticPairToken {
  variable: string;
  key: keyof ThemeColors;
  label: string;
  light: string;
  dark: string;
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

export const baseColors: BaseColorToken[] = [
  { name: 'Obsidian', variable: '--obsidian', hex: '#0B1019', note: 'Base oscura' },
  { name: 'Sillar', variable: '--sillar', hex: '#F4F1E9', note: 'Neutro cálido' },
  { name: 'Glacier', variable: '--glacier', hex: '#73DCFF', note: 'Acento IA / Cyan' },
  { name: 'Primary (Cobalt)', variable: '--primary', hex: '#2455E6', note: 'Color principal' },
  { name: 'Hover', variable: '--hover', hex: '#3565ED', note: 'Estado hover' },
  { name: 'Pressed', variable: '--pressed', hex: '#193EBC', note: 'Estado activo' },
];

export const brandScale: ScaleStep[] = [
  { index: 0, hex: '#E4ECFF' },
  { index: 1, hex: '#C7D7FF' },
  { index: 2, hex: '#A8C1FF' },
  { index: 3, hex: '#89ABFF' },
  { index: 4, hex: '#5984FC' },
  { index: 5, hex: '#3565ED', badge: 'hover' },
  { index: 6, hex: '#2455E6', badge: 'primaryShade' },
  { index: 7, hex: '#193EBC', badge: 'pressed' },
  { index: 8, hex: '#162F88' },
  { index: 9, hex: '#192D59' },
];

export const darkScale: ScaleStep[] = [
  { index: 0, hex: '#F5F7FA' },
  { index: 1, hex: '#DCE2EB' },
  { index: 2, hex: '#9CAABF' },
  { index: 3, hex: '#788BA3' },
  { index: 4, hex: '#526176' },
  { index: 5, hex: '#283344' },
  { index: 6, hex: '#192231' },
  { index: 7, hex: '#111824' },
  { index: 8, hex: '#0B1019', badge: 'obsidian' },
  { index: 9, hex: '#000000' },
];

export const semanticGroups: {
  surfaces: SemanticPairToken[];
  text: SemanticPairToken[];
  status: SemanticPairToken[];
} = {
  surfaces: [
    { variable: '--background', key: 'bg', label: 'Fondo principal', light: '#F7F8FA', dark: '#000000' },
    { variable: '--surface', key: 'surface', label: 'Superficie / Tarjetas', light: '#FFFFFF', dark: '#111824' },
    { variable: '--raised', key: 'raised', label: 'Superficie elevada', light: '#EEF1F6', dark: '#192231' },
    { variable: '--line', key: 'border', label: 'Bordes y divisores', light: '#DCE2EB', dark: '#283344' },
  ],
  text: [
    { variable: '--ink', key: 'ink', label: 'Texto principal', light: '#0B1019', dark: '#F5F7FA' },
    { variable: '--muted', key: 'muted', label: 'Texto secundario', light: '#526176', dark: '#9CAABF' },
    { variable: '--accent', key: 'accent', label: 'Texto de acento', light: '#193EBC', dark: '#89ABFF' },
    { variable: '--selected', key: 'selected', label: 'Fondo seleccionado', light: '#E4ECFF', dark: '#192D59' },
    { variable: '--focus', key: 'focus', label: 'Anillo de foco', light: '#2455E6', dark: '#89ABFF' },
    { variable: '--track', key: 'track', label: 'Rieles y controles', light: '#65758A', dark: '#788BA3' },
  ],
  status: [
    { variable: '--ai', key: 'ai', label: 'Acento IA', light: '#036A89', dark: '#73DCFF' },
    { variable: '--ai-surface', key: 'aiSurface', label: 'Superficie IA', light: '#E4F7FF', dark: '#102936' },
    { variable: '--success', key: 'success', label: 'Éxito (Success)', light: '#05744E', dark: '#34D399' },
    { variable: '--warning', key: 'warning', label: 'Advertencia (Warning)', light: '#895300', dark: '#FBBF24' },
    { variable: '--danger', key: 'danger', label: 'Peligro (Danger)', light: '#B5223B', dark: '#FF626F' },
    { variable: '--info', key: 'info', label: 'Información (Info)', light: '#204CBF', dark: '#89ABFF' },
  ],
};

export function getContrastColor(hex: string): '#0B1019' | '#F5F7FA' {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.36 ? '#0B1019' : '#F5F7FA';
}

export const tokens: TokenDefinition = {
  colors: {
    dark: {
      bg: '#000000',
      surface: '#111824',
      raised: '#192231',
      border: '#283344',
      ink: '#F5F7FA',
      muted: '#9CAABF',
      accent: '#89ABFF',
      selected: '#192D59',
      primary: '#2455E6',
      hover: '#3565ED',
      pressed: '#193EBC',
      danger: '#FF626F',
      focus: '#89ABFF',
      track: '#788BA3',
      ai: '#73DCFF',
      aiSurface: '#102936',
      success: '#34D399',
      warning: '#FBBF24',
      info: '#89ABFF',
    },
    light: {
      bg: '#F7F8FA',
      surface: '#FFFFFF',
      raised: '#EEF1F6',
      border: '#DCE2EB',
      ink: '#0B1019',
      muted: '#526176',
      accent: '#193EBC',
      selected: '#E4ECFF',
      primary: '#2455E6',
      hover: '#3565ED',
      pressed: '#193EBC',
      danger: '#B5223B',
      focus: '#2455E6',
      track: '#65758A',
      ai: '#036A89',
      aiSurface: '#E4F7FF',
      success: '#05744E',
      warning: '#895300',
      info: '#204CBF',
    },
  },
  scales: {
    brand: brandScale,
    dark: darkScale,
  },
  primaryColor: 'brand',
  primaryShade: 6,
  brand: ['#0B1019', '#F4F1E9', '#2455E6', '#73DCFF'],
  font: 'Inter',
  wordmark: 'Poppins Bold',
  sizes: {
    space: [4, 8, 12, 16, 24, 32],
    radius: [6, 8, 12, 16],
    control: [28, 34, 40],
    icon: [16, 20, 24],
    type: [12, 13, 14, 16, 20, 28],
  },
};

export const brandSwatches = [
  {
    name: 'Obsidiana',
    token: 'brand.obsidian',
    hex: '#0B1019',
    foreground: '#F4F1E9',
    usage: 'Base oscura de marca (dark.8), texto en modo claro, casaca técnica y wordmark sobre Sillar.',
  },
  {
    name: 'Blanco Sillar',
    token: 'brand.sillar',
    hex: '#F4F1E9',
    foreground: '#0B1019',
    usage: 'Papel cálido, bordado sobre Obsidiana, polo textil y CTAs sobre Cobalto.',
  },
  {
    name: 'Azul Cobalto',
    token: 'brand.cobalt',
    hex: '#2455E6',
    foreground: '#F4F1E9',
    usage: 'Isotipo oficial, acción directa del sistema, etiquetas tejidas y patrón Encuentro.',
  },
  {
    name: 'Cian Glaciar',
    token: 'brand.glacier_ai',
    hex: '#73DCFF',
    foreground: '#0B1019',
    usage: 'Identifica exclusivamente la asistencia y herramientas de Inteligencia Artificial.',
  },
];

export const colorLabels: Array<{ key: keyof ThemeColors; label: string }> = [
  { key: 'bg', label: 'Fondo' },
  { key: 'surface', label: 'Panel' },
  { key: 'raised', label: 'Superficie elevada' },
  { key: 'border', label: 'Divisor' },
  { key: 'ink', label: 'Texto' },
  { key: 'muted', label: 'Texto secundario' },
  { key: 'accent', label: 'Enlace' },
  { key: 'selected', label: 'Selección' },
  { key: 'primary', label: 'Acción' },
  { key: 'hover', label: 'Al pasar el cursor' },
  { key: 'pressed', label: 'Al presionar' },
  { key: 'danger', label: 'Error' },
  { key: 'focus', label: 'Foco' },
  { key: 'track', label: 'Contorno de control' },
  { key: 'ai', label: 'Inteligencia artificial' },
  { key: 'aiSurface', label: 'Panel de IA' },
  { key: 'success', label: 'Éxito' },
  { key: 'warning', label: 'Advertencia' },
  { key: 'info', label: 'Información' },
];

export const desktopTypeScale = [
  { name: 'Metadatos', size: 12, lineHeight: 16, weight: 400 },
  { name: 'Barra de herramientas', size: 13, lineHeight: 18, weight: 500 },
  { name: 'Texto de lectura', size: 14, lineHeight: 20, weight: 400 },
  { name: 'Título de panel', size: 16, lineHeight: 22, weight: 600 },
  { name: 'Sección', size: 20, lineHeight: 26, weight: 600 },
  { name: 'Título de vista', size: 28, lineHeight: 34, weight: 700 },
];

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
    <title>Encuentro · Tinku Labs</title>
    <rect width="1000" height="600" fill="${bg}"/>
    <g fill="none" stroke="${fg}" stroke-width="3">${lines}</g>
  </svg>`;
}

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `[${r}, ${g}, ${b}]`;
}

export function generateRustTokensModule(): string {
  const formatTheme = (name: string, palette: ThemeColors) => {
    const entries = Object.entries(palette)
      .map(
        ([k, v]) =>
          `    pub const ${k.replace(/([A-Z])/g, '_$1').toUpperCase()}: [u8; 3] = ${hexToRgbTuple(v)}; // ${v}`
      )
      .join('\n');
    return `pub mod ${name} {\n${entries}\n}`;
  };

  const formatScale = (constName: string, steps: ScaleStep[]) => {
    const entries = steps
      .map(
        (s) =>
          `        ${hexToRgbTuple(s.hex)}, // ${s.index}: ${s.hex}${s.badge ? ` (${s.badge})` : ''}`
      )
      .join('\n');
    return `    pub const ${constName}: [[u8; 3]; 10] = [\n${entries}\n    ];`;
  };

  return `//! Tinku Labs · Tinku Cobalt Design System
//! Tokens oficiales para aplicaciones nativas de escritorio e IA en Rust + iced.

pub mod brand {
    pub const OBSIDIANA: [u8; 3]     = [11, 16, 25];    // #0B1019
    pub const BLANCO_SILLAR: [u8; 3] = [244, 241, 233]; // #F4F1E9
    pub const AZUL_COBALTO: [u8; 3]  = [36, 85, 230];   // #2455E6
    pub const CIAN_GLACIAR: [u8; 3]  = [115, 220, 255]; // #73DCFF
    pub const HOVER: [u8; 3]         = [53, 101, 237];  // #3565ED
    pub const PRESSED: [u8; 3]       = [25, 62, 188];   // #193EBC
    pub const PRIMARY_SHADE: usize   = 6;

${formatScale('BRAND_SCALE', brandScale)}

${formatScale('DARK_SCALE', darkScale)}
}

${formatTheme('dark', tokens.colors.dark)}

${formatTheme('light', tokens.colors.light)}

pub mod sizes {
    pub const SPACE: [f32; 6]   = [4.0, 8.0, 12.0, 16.0, 24.0, 32.0];
    pub const RADIUS: [f32; 4]  = [6.0, 8.0, 12.0, 16.0];
    pub const CONTROL: [f32; 3] = [28.0, 34.0, 40.0];
    pub const ICON: [f32; 3]    = [16.0, 20.0, 24.0];
}
`;
}

export const rustSvgSnippet = `use iced::widget::svg;

pub fn download_icon(dark: bool) -> iced::widget::Svg<'static> {
    let bytes = include_bytes!("../assets/download.svg");
    let color = if dark { "#F5F7FA" } else { "#0B1019" };
    let source = String::from_utf8_lossy(bytes)
        .replace("currentColor", color);
    svg(svg::Handle::from_memory(source.into_bytes()))
        .width(16)
        .height(16)
}`;

export const rustUsageSnippet = `mod tinku;

use iced::Color;

pub fn primary_cobalt(dark: bool) -> Color {
    let [r, g, b] = if dark {
        tinku::dark::PRIMARY // #2455E6 Azul Cobalto
    } else {
        tinku::light::PRIMARY
    };
    Color::from_rgb8(r, g, b)
}

pub fn ai_glacier(dark: bool) -> Color {
    let [r, g, b] = if dark {
        tinku::dark::AI // #73DCFF Cian Glaciar
    } else {
        tinku::light::AI // #036A89
    };
    Color::from_rgb8(r, g, b)
}`;
