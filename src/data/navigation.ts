export interface NavItem {
  label: string;
  href: string;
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
        href: '/desktop',
        icon: 'layout-dashboard',
        tags: 'inicio guía tinku cobalt diseño rust iced windows escritorio',
      },
      {
        label: 'Identidad visual',
        href: '/identidad',
        icon: 'paw',
        tags: 'marca oso tinku labs cobalto sillar obsidiana encuentro',
      },
      {
        label: 'Identidad física',
        href: '/identidad/fisica',
        icon: 'shirt',
        tags: 'casacas polos bordado identidad fisica ropa patron grafico textil prendas etiquetas encuentro',
      },
    ],
  },
  {
    title: 'Fundamentos',
    items: [
      {
        label: 'Color y contraste',
        href: '/desktop/color',
        icon: 'palette',
        tags: 'paleta hex tema obsidiana blanco sillar azul cobalto cian glaciar ia',
      },
      {
        label: 'Tipografía y medidas',
        href: '/desktop/tipografia',
        icon: 'typography',
        tags: 'inter poppins fuentes escala radio espacio 4px cifras tabulares segoe',
      },
      {
        label: 'Iconografía',
        href: '/desktop/iconos',
        icon: 'apps',
        tags: 'tabler svg iconos copiar trazo 1.75 herramientas',
      },
      {
        label: 'Movimiento',
        href: '/desktop/movimiento',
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
        href: '/desktop/componentes',
        icon: 'stack-2',
        tags: 'switch botones campos estados aviso formulario densidad cómoda compacta',
      },
      {
        label: 'Tinku PDF',
        href: '/desktop/pdf',
        icon: 'file-text',
        tags: 'editor prototipo imagen documento zoom ocr asistente ia páginas',
      },
      {
        label: 'Encoder y Stream',
        href: '/desktop/patrones',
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
        href: '/desktop/rust',
        icon: 'brand-rust',
        tags: 'rust iced 0.14 cargo svg include_bytes tinku.rs escritorio nativo',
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
        href: '/identidad',
        icon: 'paw',
        tags: 'identidad marca tinku cobalt encuentro castilla arequipa oso anteojos lamina',
      },
      {
        label: 'Identidad física',
        href: '/identidad/fisica',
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
        href: '/identidad/desktop',
        icon: 'device-desktop',
        badge: 'Activa',
        tags: 'identidad desktop escritorio windows linux macos barra título',
      },
      {
        label: 'Web',
        href: '/identidad/web',
        icon: 'world',
        badge: 'Pronto',
        tags: 'identidad web astro react tailwind favicon opengraph editorial',
      },
      {
        label: 'Mobile',
        href: '/identidad/mobile',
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
