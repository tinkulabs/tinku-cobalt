export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
  icon: string;
  badge?: string;
  tags?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const topPlatforms = [
  {
    id: 'overview',
    label: 'Inicio',
    href: '/',
    icon: 'layout-dashboard',
  },
  {
    id: 'identidad',
    label: 'Identidad',
    href: '/identidad',
    icon: 'paw',
  },
  {
    id: 'color',
    label: 'Color',
    href: '/color',
    icon: 'palette',
  },
  {
    id: 'desktop',
    label: 'Desktop',
    href: '/desktop',
    icon: 'device-desktop',
    status: 'active' as const,
  },
  {
    id: 'web',
    label: 'Web',
    href: '/web',
    icon: 'world',
    status: 'active' as const,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    href: '/mobile',
    icon: 'device-mobile',
    status: 'planned' as const,
  },
] as const;

export type TopPlatformId = (typeof topPlatforms)[number]['id'];

const colorGuide: NavItem = {
  label: 'Color y contraste',
  href: '/color',
  icon: 'palette',
  tags: 'paleta hex pure black negro puro obsidiana sillar cobalto glaciar escalas brand dark neutral tokens semánticos light wcag',
};

export const colorNavGroups: NavGroup[] = [
  {
    title: 'Color y contraste',
    items: [
      { ...colorGuide, href: '/color#color', sectionId: 'color' },
      { label: 'Variables base', href: '/color#base', sectionId: 'base', icon: 'palette' },
      { label: 'Escala Brand', href: '/color#brand', sectionId: 'brand', icon: 'palette' },
      { label: 'Escala Dark', href: '/color#dark', sectionId: 'dark', icon: 'moon' },
      { label: 'Tokens semánticos', href: '/color#tokens', sectionId: 'tokens', icon: 'file-code' },
      { label: 'Bordes en Tailwind y Mantine', href: '/color#bordes', sectionId: 'bordes', icon: 'adjustments-horizontal', tags: 'default-border line line-strong 292929 3a3a3a hover reposo dark.4 paper card input popover appshell' },
      { label: 'Validación WCAG AA', href: '/color#contraste', sectionId: 'contraste', icon: 'shield-check', tags: 'accesibilidad ratios foco' },
    ],
  },
];

export const desktopNavGroups: NavGroup[] = [
  {
    title: 'Guía',
    items: [
      {
        label: 'Introducción',
        href: '/desktop#introduccion',
        sectionId: 'introduccion',
        icon: 'layout-dashboard',
        tags: 'inicio guía tinku cobalt diseño rust iced windows escritorio',
      },
    ],
  },
  {
    title: 'Fundamentos',
    items: [
      colorGuide,
      {
        label: 'Tipografía y medidas',
        href: '/desktop#tipografia',
        sectionId: 'tipografia',
        icon: 'typography',
        tags: 'inter poppins fuentes escala radio espacio 4px cifras tabulares segoe',
      },
      {
        label: 'Iconografía',
        href: '/desktop#iconos',
        sectionId: 'iconos',
        icon: 'apps',
        tags: 'tabler svg iconos copiar trazo 1.75 herramientas',
      },
      {
        label: 'Movimiento',
        href: '/desktop#movimiento',
        sectionId: 'movimiento',
        icon: 'wave-sine',
        tags: 'animación motion gsap transiciones duración 140ms 220ms reducir movimiento',
      },
    ],
  },
  {
    title: 'Interfaz',
    items: [
      {
        label: 'Componentes',
        href: '/desktop#componentes',
        sectionId: 'componentes',
        icon: 'stack-2',
        tags: 'switch botones campos estados aviso formulario densidad cómoda compacta',
      },
      {
        label: 'Tinku PDF',
        href: '/desktop#pdf',
        sectionId: 'pdf',
        icon: 'file-text',
        tags: 'editor prototipo imagen documento zoom ocr asistente ia páginas',
      },
      {
        label: 'Encoder y Stream',
        href: '/desktop#patrones',
        sectionId: 'patrones',
        icon: 'adjustments-horizontal',
        tags: 'patrones audio transmisión cola vídeo dpi escala',
      },
    ],
  },
  {
    title: 'Desarrollo',
    items: [
      {
        label: 'Rust e iced',
        href: '/desktop#rust',
        sectionId: 'rust',
        icon: 'brand-rust',
        tags: 'rust iced 0.14 cargo svg include_bytes tinku.rs escritorio nativo ai implementation rules design-tokens.json ai-guidelines.md llms.txt',
      },
    ],
  },
];

export const webPlatforms: NavGroup = {
  title: 'Tinku Web',
  items: [
    { label: 'Landing', href: '/web#landing', icon: 'world', tags: 'movimiento narrativa demo portada web' },
    { label: 'Dashboards', href: '/web/dashboards', icon: 'layout-dashboard', badge: 'Pronto' },
    colorGuide,
  ],
};

// Los números corresponden a los capítulos de TINKU-WEB-MOTION.md.
export const landingChapters = [
  { number: 1, id: 'instruccion', label: 'Instrucción para IA', icon: 'terminal-2', tags: 'prompt ejemplo' },
  { number: 2, id: 'perfiles', label: 'Perfiles y color', icon: 'palette', tags: 'web landing tipografía tema' },
  { number: 3, id: 'composicion', label: 'Márgenes y escala', icon: 'layout-sidebar', tags: 'composición tipografía medidas grilla espaciado' },
  { number: 4, id: 'parametros', label: 'Movimiento en JSON', icon: 'adjustments-horizontal', tags: 'parámetros resortes tiempos' },
  { number: 5, id: 'portada', label: 'Escenas de portada', icon: 'wave-sine', tags: 'hero scroll sticky morph svg órbitas' },
  { number: 6, id: 'capitulos', label: 'Capítulos de producto', icon: 'stack-2', tags: 'capacidades ilustración persistente' },
  { number: 7, id: 'profundidad', label: 'Parallax y destellos', icon: 'sparkles', tags: 'halos profundidad animaciones entradas puntero microinteracciones' },
  { number: 8, id: 'movil', label: 'Móvil y accesibilidad', icon: 'device-mobile', tags: 'responsive breakpoints reducción movimiento rendimiento' },
  { number: 9, id: 'presentaciones', label: 'Presentaciones y PDF', icon: 'file-type-pdf', tags: 'diapositivas 16:9' },
  { number: 10, id: 'integracion', label: 'Integración y tokens', icon: 'file-code', tags: 'css tailwind astro react' },
  { number: 11, id: 'verificacion', label: 'Verificación', icon: 'check', tags: 'criterios aceptación pruebas' },
];

export const webNavGroups: NavGroup[] = [
  {
    ...webPlatforms,
    items: [{ ...webPlatforms.items[0], sectionId: 'landing' }, ...webPlatforms.items.slice(1)],
  },
  {
    title: 'Guía de landing',
    items: landingChapters.map(({ id, label, icon, tags }) => ({
      label, icon, tags, href: `/web#${id}`, sectionId: id,
    })),
  },
];

export const identityNavGroups: NavGroup[] = [
  {
    title: 'Identidad Tinku Cobalt',
    items: [
      {
        label: 'Identidad visual',
        href: '/identidad#visual',
        sectionId: 'visual',
        icon: 'paw',
        tags: 'identidad marca tinku cobalt encuentro castilla arequipa oso anteojos lamina',
      },
      {
        label: 'Identidad física',
        href: '/identidad#fisica',
        sectionId: 'fisica',
        icon: 'shirt',
        tags: 'casaca obsidiana polo sillar bordado textil prendas patron encuentro svg',
      },
    ],
  },
  {
    title: 'Por plataforma',
    items: [
      {
        label: 'Desktop · Rust',
        href: '/identidad#desktop',
        sectionId: 'desktop',
        icon: 'device-desktop',
        badge: 'Activa',
        tags: 'identidad desktop escritorio windows linux macos barra título',
      },
      {
        label: 'Web',
        href: '/identidad#web',
        sectionId: 'web',
        icon: 'world',
        badge: 'Activa',
        tags: 'identidad web astro react tailwind favicon opengraph editorial',
      },
      {
        label: 'Mobile',
        href: '/identidad#mobile',
        sectionId: 'mobile',
        icon: 'device-mobile',
        badge: 'Pronto',
        tags: 'identidad mobile ios android icono adaptativo squircle splash táctil',
      },
    ],
  },
];

export interface SearchItem {
  title: string;
  section: string;
  href: string;
  icon: string;
  tags: string;
}

export const searchItems: SearchItem[] = [
  {
    title: 'Tinku Cobalt · Inicio',
    section: 'Landing',
    href: '/',
    icon: 'layout-dashboard',
    tags: 'landing plataformas desktop web mobile tinku cobalt encuentro',
  },
  ...identityNavGroups.flatMap((g) =>
    g.items.map((item) => ({
      title: item.label,
      section: 'Identidad',
      href: item.href,
      icon: item.icon,
      tags: item.tags ?? '',
    }))
  ),
  {
    title: colorGuide.label,
    section: 'Color global',
    href: colorGuide.href,
    icon: colorGuide.icon,
    tags: colorGuide.tags ?? '',
  },
  ...colorNavGroups[0].items.slice(1).map((item) => ({
    title: item.label,
    section: 'Color global',
    href: item.href,
    icon: item.icon,
    tags: item.tags ?? '',
  })),
  {
    title: 'Design Tokens JSON',
    section: 'Color global',
    href: '/design-tokens.json',
    icon: 'file-code',
    tags: 'design-tokens.json descarga fuente canónica paleta global light dark',
  },
  ...desktopNavGroups.flatMap((g) =>
    g.items
      .filter((item) => item.href.startsWith('/desktop'))
      .map((item) => ({
        title: item.label,
        section: `Desktop · ${g.title}`,
        href: item.href,
        icon: item.icon,
        tags: item.tags ?? '',
      }))
  ),
  {
    title: 'Agent Skills · tinkulabs-rust-skills',
    section: 'Desktop · Desarrollo',
    href: '/desktop#rust-skills',
    icon: 'terminal-2',
    tags: 'agent skills tinkulabs-rust-skills rust-project-structuring tinku-iced-ui codex claude opencode workspace crates barra 46px',
  },
  {
    title: 'AI Implementation Rules · Rust e iced',
    section: 'Desktop · Desarrollo',
    href: '/desktop#ai-rules',
    icon: 'shield-check',
    tags: 'ai implementation rules reglas ia codex claude gemini cursor design-tokens.json ai-guidelines.md llms.txt colores prohibidos pure black',
  },
  ...webNavGroups.flatMap((group) =>
    group.items.filter((item) => item.href.startsWith('/web')).map((item) => ({
      title: item.label,
      section: `Web · ${group.title}`,
      href: item.href,
      icon: item.icon,
      tags: item.tags ?? '',
    }))
  ),
  {
    title: 'Tinku Mobile · Hoja de ruta',
    section: 'Plataformas',
    href: '/mobile',
    icon: 'device-mobile',
    tags: 'mobile próximamente ios android táctil roadmap',
  },
];
