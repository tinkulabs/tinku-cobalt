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
    status: 'planned' as const,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    href: '/mobile',
    icon: 'device-mobile',
    status: 'planned' as const,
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
      {
        label: 'Color y contraste',
        href: '/desktop#color',
        sectionId: 'color',
        icon: 'palette',
        tags: 'paleta hex tema pure black negro puro obsidiana blanco sillar azul cobalto cian glaciar ia escala brand dark neutral 0-9 tokens semanticos light wcag',
      },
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
        badge: 'Pronto',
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
  ...desktopNavGroups.flatMap((g) =>
    g.items
      .filter((item) => !item.href.startsWith('/identidad'))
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
  {
    title: 'Tinku Web · Hoja de ruta',
    section: 'Plataformas',
    href: '/web',
    icon: 'world',
    tags: 'web próximamente astro react tailwind roadmap',
  },
  {
    title: 'Tinku Mobile · Hoja de ruta',
    section: 'Plataformas',
    href: '/mobile',
    icon: 'device-mobile',
    tags: 'mobile próximamente ios android táctil roadmap',
  },
];
