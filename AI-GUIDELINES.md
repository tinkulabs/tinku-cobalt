# Tinku Cobalt Desktop · AI Implementation Guidelines (`Tinku Pure Black`)

Especificación técnica oficial e inequívoca para que cualquier agente de IA (Codex, Claude, Gemini, Cursor, Windsurf, etc.) implemente aplicaciones nativas de escritorio de **Tinku Labs** en **Rust + `iced 0.14`** con soporte completo para **Modo Oscuro (`Tinku Pure Black`)** y **Modo Claro (`Light`)**, sin interpretar ni inventar colores por su cuenta.

## Fuentes canónicas y Agent Skills

- **Guía interactiva:** `https://design.tinkulabs.com/desktop`
- **Guía global de color y contraste:** `https://design.tinkulabs.com/color`
- **Fuente única de verdad (JSON):** `https://design.tinkulabs.com/design-tokens.json`
- **Módulo Rust descargable:** `https://design.tinkulabs.com/desktop/tinku.rs`
- **Directrices para agentes IA (Markdown):** `https://design.tinkulabs.com/desktop/AI-GUIDELINES.md`
- **Índice compacto para LLMs:** `https://design.tinkulabs.com/desktop/llms.txt`
- **Isotipo oficial (SVG):** `https://design.tinkulabs.com/images/tinku-bear.svg`
- **Agent Skills oficiales (Rust + Iced):** `https://github.com/tinkulabs/tinkulabs-rust-skills` (`rust-project-structuring` para inicializar el workspace `desktop / engine / platform` y `tinku-iced-ui` para implementar pantallas).

> **Regla multiplataforma de Tinku Labs:** Desktop, Web y Mobile comparten el 100 % de esta paleta cromática (`Tinku Cobalt · Pure Black`), pero **nunca** copian los componentes de otra plataforma. En Desktop usa controles compactos (`28/34 px`), barra de título integrada de `46 px` e inspectores laterales divididos (no botones de `44 px` ni *bottom sheets* móviles).

---

## 1. Reglas obligatorias de implementación

1. **Utilizar exclusivamente tokens semánticos en los componentes.** Ningún widget de `iced` debe elegir tonos arbitrarios de las escalas `brand` o `dark`.
2. **Centralizar todos los colores en el módulo de tema (`src/tinku.rs` y `src/theme.rs`).**
3. **Prohibir colores HEX o tuplas RGB escritas directamente en las vistas (`view()`).**
4. **No utilizar los colores predeterminados de `iced` cuando exista un token de Tinku.**
5. **Utilizar negro puro `#000000` como fondo principal (`--background`) y lienzo (`--canvas`) del modo Dark.**
6. **Utilizar exclusivamente grises neutros para todas las superficies estructurales oscuras** (`#0C0C0C` barras, `#101010` paneles/tarjetas, `#191919` superficies elevadas, `#202020` hover, `#292929` superficie presionada).
7. **Reservar el Azul Cobalto (`#2455E6`) para acciones principales** (`--primary`, con `--primary-hover: #3565ED`, `--primary-pressed: #193EBC`, `--on-primary: #FFFFFF`).
8. **Reservar el Cian Glaciar (`#73DCFF` en Dark / `#036A89` en Light) para funciones de Inteligencia Artificial** (`--ai`, `--ai-surface`, `--ai-border`).
9. **Utilizar blanco (`#F5F7FA`) con texto `#0B1019` para la navegación activa en Dark, y cobalto suave (`#E4ECFF`) con texto `#193EBC` para la navegación activa en Light** (`--nav-active` / `--nav-active-ink`). No usar pastillas negras en modo Light.
10. **Mantener intacto el color original de los documentos PDF y medios en ambos temas**, y **evitar degradados, resplandores (`box-shadow` azulados) y transparencias azuladas**.

### Bordes obligatorios en Desktop, Web y Mobile

- **En reposo:** `--line` (`#292929` Dark / `#DCE2EB` Light) es el único borde por defecto de `1 px` para tarjetas, paneles, inputs, modales, tablas y divisores.
- **En interacción:** `--line-strong` (`#3A3A3A` Dark / `#C5CDD8` Light) solo se usa en `:hover` o énfasis puntual, nunca en reposo. Usa `--focus` para el foco visible por teclado.
- **Web:** mapea los bordes de `Paper`, `Card`, `Input`, `Popover`, `AppShell` y `default-border` en reposo a `var(--line)`, sin `#525252` ni blancos con alta opacidad. En Tailwind usa `border-line` o `border-default-border`; en Mantine carga `dark.4` como `#292929`. El [mapeo CSS exacto](https://design.tinkulabs.com/color#bordes) cubre `--paper-border-color`, `--input-bd`, `--popover-border-color`, `--app-shell-border-color` y `--mantine-color-default-border`.

### Colores prohibidos en superficies generales del modo Dark

Estos colores pueden existir únicamente en constantes corporativas o en la escala `brand` cuando corresponda a piezas de marca, pero **jamás** deben usarse en fondos, tarjetas, paneles, barras, bordes ni superficies generales del modo Dark:

| Color prohibido | Motivo | Reemplazo semántico Dark |
| :--- | :--- | :--- |
| `#111824` | Antiguo fondo/panel azulado | `--surface` / `--sidebar` (`#101010`) |
| `#192231` | Antigua superficie elevada azulada | `--raised` (`#191919`) |
| `#283344` | Antiguo borde/divisor azulado | `--line` (`#292929`) |
| `#192D59` | Antigua selección azulada | `--selected` (`#242424`) |
| `#0B1019` | Obsidiana usada como fondo general oscuro | `--background` (`#000000`) o `--toolbar` (`#0C0C0C`) |
| `#102936` | Antigua superficie azulada de IA | `--ai-surface` (`#101010`) + `--ai-border` (`#303030`) |

---

## 2. Variables base globales y escalas (0–9)

### Variables base globales

| Variable | HEX | RGB | Rol |
| :--- | :--- | :--- | :--- |
| `--obsidian` | `#0B1019` | `[11, 16, 25]` | Texto principal Light y usos corporativos |
| `--pure-black` | `#000000` | `[0, 0, 0]` | Fondo principal y lienzo en modo Dark |
| `--sillar` | `#F4F1E9` | `[244, 241, 233]` | Neutro cálido corporativo / papel |
| `--glacier` | `#73DCFF` | `[115, 220, 255]` | Acento corporativo de Inteligencia Artificial |
| `--primary` | `#2455E6` | `[36, 85, 230]` | Acción principal (`brand.6`, `primaryShade: 6`) |
| `--hover` | `#3565ED` | `[53, 101, 237]` | Hover de acción principal (`brand.5`) |
| `--pressed` | `#193EBC` | `[25, 62, 188]` | Pressed de acción principal (`brand.7`) |

### Escala Brand (0–9) · `primaryShade: 6`

| Token | HEX | RGB | Nota |
| :--- | :--- | :--- | :--- |
| `brand.0` | `#E4ECFF` | `[228, 236, 255]` | Selección suave en Light |
| `brand.1` | `#C7D7FF` | `[199, 215, 255]` | — |
| `brand.2` | `#A8C1FF` | `[168, 193, 255]` | — |
| `brand.3` | `#89ABFF` | `[137, 171, 255]` | Acento, foco e info en Dark |
| `brand.4` | `#5984FC` | `[89, 132, 252]` | — |
| `brand.5` | `#3565ED` | `[53, 101, 237]` | `hover` |
| `brand.6` | `#2455E6` | `[36, 85, 230]` | `primaryShade` |
| `brand.7` | `#193EBC` | `[25, 62, 188]` | `pressed` / Acento en Light |
| `brand.8` | `#162F88` | `[22, 47, 136]` | — |
| `brand.9` | `#192D59` | `[25, 45, 89]` | Reservado marca (prohibido en superficies Dark) |

### Escala Dark Neutral (0–9) · `Tinku Pure Black`

| Token | HEX | RGB | Uso |
| :--- | :--- | :--- | :--- |
| `dark.0` | `#F5F7FA` | `[245, 247, 250]` | Texto principal y pestaña activa Dark |
| `dark.1` | `#E4E4E7` | `[228, 228, 231]` | Texto e iconografía de controles |
| `dark.2` | `#A1A1AA` | `[161, 161, 170]` | Texto secundario |
| `dark.3` | `#858585` | `[133, 133, 133]` | Controles auxiliares y rieles |
| `dark.4` | `#292929` | `[41, 41, 41]` | Borde en reposo (Mantine); coincide con `--line` en Dark |
| `dark.5` | `#292929` | `[41, 41, 41]` | Divisores y superficie presionada |
| `dark.6` | `#191919` | `[25, 25, 25]` | Superficies elevadas y hover de navegación |
| `dark.7` | `#101010` | `[16, 16, 16]` | Tarjetas, paneles laterales y superficie IA |
| `dark.8` | `#0C0C0C` | `[12, 12, 12]` | Barras de herramientas |
| `dark.9` | `#000000` | `[0, 0, 0]` | Fondo principal y lienzo |

---

## 3. Tokens semánticos definitivos (34 tokens)

### A. Superficies y estructura

| Token CSS | Campo Rust (`SemanticPalette`) | ☀️ Light | 🌙 Dark | Uso obligatorio |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `background` | `#F7F8FA` | `#000000` | Fondo raíz de la ventana |
| `--surface` | `surface` | `#FFFFFF` | `#101010` | Tarjetas, paneles, botones secundarios y campos |
| `--raised` | `raised` | `#EEF1F6` | `#191919` | Contenedores elevados, chips y fondos desactivados |
| `--toolbar` | `toolbar` | `#FFFFFF` | `#0C0C0C` | Barras superiores y barras de herramientas |
| `--sidebar` | `sidebar` | `#FFFFFF` | `#101010` | Paneles laterales de navegación o inspector |
| `--canvas` | `canvas` | `#F7F8FA` | `#000000` | Escenario central detrás de páginas PDF o vídeo |
| `--line` | `line` | `#DCE2EB` | `#292929` | Único borde por defecto en reposo (`1 px`) |
| `--line-strong` | `line_strong` | `#C5CDD8` | `#3A3A3A` | Solo hover o énfasis puntual; nunca en reposo |
| `--surface-hover` | `surface_hover` | `#EEF1F6` | `#202020` | Fondo de controles secundarios al pasar el cursor |
| `--surface-pressed` | `surface_pressed` | `#E4E8EF` | `#292929` | Fondo de controles secundarios al presionar |

### B. Texto e interacción

| Token CSS | Campo Rust (`SemanticPalette`) | ☀️ Light | 🌙 Dark | Uso obligatorio |
| :--- | :--- | :--- | :--- | :--- |
| `--ink` | `ink` | `#0B1019` | `#F5F7FA` | Texto principal y títulos |
| `--muted` | `muted` | `#526176` | `#A1A1AA` | Texto secundario, etiquetas auxiliares y metadatos |
| `--icon` | `icon` | `#526176` | `#E4E4E7` | Iconos Tabler SVG en controles y barras |
| `--accent` | `accent` | `#193EBC` | `#89ABFF` | Enlaces, indicadores activos puntuales y código |
| `--selected` | `selected` | `#E4ECFF` | `#242424` | Fondo de herramienta conmutable activa o fila seleccionada |
| `--selected-ink` | `selected_ink` | `#193EBC` | `#89ABFF` | Texto e icono sobre `--selected` |
| `--focus` | `focus` | `#2455E6` | `#89ABFF` | Anillo/borde de foco por teclado |
| `--track` | `track` | `#65758A` | `#858585` | Riel inactivo de switches, sliders y bordes punteados |
| `--disabled` | `disabled` | `#8A94A3` | `#636363` | Texto e icono de controles desactivados |

### C. Navegación principal

| Token CSS | Campo Rust (`SemanticPalette`) | ☀️ Light | 🌙 Dark | Uso obligatorio |
| :--- | :--- | :--- | :--- | :--- |
| `--nav-active` | `nav_active` | `#E4ECFF` | `#F5F7FA` | Fondo de la pestaña o sección activa en navegación principal |
| `--nav-active-ink` | `nav_active_ink` | `#193EBC` | `#0B1019` | Texto e icono sobre `--nav-active` |
| `--nav-hover` | `nav_hover` | `#EEF1F6` | `#191919` | Fondo hover de pestaña inactiva |
| `--nav-ink` | `nav_ink` | `#526176` | `#E4E4E7` | Texto e icono de pestaña inactiva |

### D. Botones principales

| Token CSS | Campo Rust (`SemanticPalette`) | ☀️ Light | 🌙 Dark | Uso obligatorio |
| :--- | :--- | :--- | :--- | :--- |
| `--primary` | `primary` | `#2455E6` | `#2455E6` | Fondo de la acción principal (máximo 1 por grupo funcional) |
| `--primary-hover` | `primary_hover` | `#3565ED` | `#3565ED` | Fondo hover del botón principal |
| `--primary-pressed` | `primary_pressed` | `#193EBC` | `#193EBC` | Fondo presionado del botón principal |
| `--on-primary` | `on_primary` | `#FFFFFF` | `#FFFFFF` | Texto e icono sobre el botón principal |

### E. Inteligencia artificial y estados

| Token CSS | Campo Rust (`SemanticPalette`) | ☀️ Light | 🌙 Dark | Uso obligatorio |
| :--- | :--- | :--- | :--- | :--- |
| `--ai` | `ai` | `#036A89` | `#73DCFF` | Texto, borde activo e icono (`sparkles`) de funciones de IA |
| `--ai-surface` | `ai_surface` | `#E4F7FF` | `#101010` | Fondo de paneles, tarjetas y botones de IA |
| `--ai-border` | `ai_border` | `#B8E6F5` | `#303030` | Borde de énfasis específico de IA |
| `--success` | `success` | `#05744E` | `#34D399` | Estado completado / validación correcta |
| `--warning` | `warning` | `#895300` | `#FBBF24` | Advertencia preventiva |
| `--danger` | `danger` | `#B5223B` | `#FF626F` | Error o acción destructiva |
| `--info` | `info` | `#204CBF` | `#89ABFF` | Avisos informativos neutros |

---

## 4. Mapeo exacto de estados en Rust + `iced 0.14`

### Matriz de estados por tipo de control

| Componente | `Active` (Normal) | `Hovered` | `Pressed` | `Selected` / Activo | `Disabled` | `Focused` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Botón primario** | bg `primary`, fg `on_primary` | bg `primary_hover`, fg `on_primary` | bg `primary_pressed`, fg `on_primary` | — | bg `raised`, fg `disabled`, border `line` | border/ring `focus` |
| **Botón secundario** | bg `surface`, fg `ink`, icon `icon`, border `line` | bg `surface_hover`, fg `ink`, border `line_strong` | bg `surface_pressed`, fg `ink`, border `line` | bg `selected`, fg `selected_ink` | bg `raised`, fg `disabled`, border `line` | border `focus` |
| **Botón ghost / icono** | bg `transparent`, fg `muted`, icon `icon` | bg `surface_hover`, fg `ink` | bg `surface_pressed`, fg `ink` | bg `selected`, fg `selected_ink` | bg `transparent`, fg `disabled` | border `focus` |
| **Pestaña de navegación** | bg `transparent`, fg `nav_ink` | bg `nav_hover`, fg `ink` | bg `nav_hover`, fg `ink` | bg `nav_active`, fg `nav_active_ink` | bg `transparent`, fg `disabled` | border `focus` |
| **Botón / Acción IA** | bg `ai_surface`, fg `ai`, border `line` | bg `surface_hover`, fg `ai`, border `ai` | bg `surface_pressed`, fg `ai`, border `ai` | bg `ai_surface`, fg `ai`, border `ai` | bg `raised`, fg `disabled`, border `line` | border `focus` |
| **Input / Select** | bg `surface`, fg `ink`, placeholder `muted`, border `line` | border `line_strong` | — | — | bg `raised`, fg `disabled`, border `line` | border `focus` (`1.5 px`) |

### Arquitectura recomendada en Rust (`tinkulabs-rust-skills`)

1. **Workspace Cargo de 3 crates:**
   - `crates/desktop`: Interfaz Iced 0.14 (`app`, `state`, `message`, `update`, `view`, `components`, `theme`, `icons`).
   - `crates/engine`: Dominio puro, modelos y validaciones sin dependencia de Iced ni efectos del SO.
   - `crates/platform`: Rutas de usuario (`directories`), preferencias TOML, archivos y `tracing`.
2. **Barra superior integrada (`46 px`):**
   - Fila de borde a borde sobre `--toolbar` (`#0C0C0C` Dark / `#FFFFFF` Light) con divisor inferior de `1 px` (`--line`).
   - Izquierda: Oso Tinku (`24 px`, blanco en Dark y Cobalto `#2455E6` en Light) + nombre del producto en negrita + zona libre para arrastrar ventana.
   - Derecha: Tema, Configuración y Cuenta (`34×34 px` con tooltip) y, en Windows, Minimizar, Maximizar/Restaurar y Cerrar (`44×46 px`).
3. **Foco explícito por teclado y modo offline:**
   - En Iced 0.14 los botones estándar no exponen foco nativo: mantén el foco explícito en `state.rs` para recorrer controles con `Tab` / `Shift+Tab`, activar con `Enter` / `Espacio` y cerrar paneles con `Esc`.
   - Carga iconos SVG con `LazyLock<svg::Handle>` y tíntalos mediante `svg::Style { color: Some(t.icon) }` sin clonar strings por frame.
   - Mantén la experiencia `Invitado · Plan Free` funcional sin conexión ni cuenta obligatoria, ejecutando tareas pesadas en Tokio con opción de cancelar.

---

## 5. Tipografía, geometría, iconos y movimiento (Invariantes)

- **Tipografía de interfaz:** `Inter` (`Segoe UI` como fallback en Windows). Activar `tabular-nums` en contadores, páginas, zoom, tiempos y bitrates.
  - Escala lógica: `12/16` (400 metadatos), `13/18` (500 barra de herramientas), `14/20` (400 lectura), `16/22` (600 título de panel), `20/26` (600 sección), `28/34` (700 título de vista).
- **Tipografía de marca:** `Poppins Bold` exclusivamente para firmas de producto (`Tinku PDF`, `Tinku Encoder`, `Tinku Stream`) y `Tinku Labs`.
- **Espaciado (base 4 en unidades lógicas):** `[4, 8, 12, 16, 24, 32]`.
- **Radios de esquina:** `6 px` (compacto), `8 px` (botones y controles estándar), `12 px` (tarjetas internas y grupos), `16 px` (ventanas y diálogos).
- **Alturas de control:** `34 px` (densidad cómoda estándar), `28 px` (densidad compacta), `40 px` (acciones destacadas).
- **Iconografía:** Tabler Icons Outline, trazo `1.75`, tamaños `16 px` (herramientas), `20 px` (navegación) y `24 px` (estados vacíos). Conservar licencia MIT.
- **Movimiento:** `140 ms` pulsación de botón, `180 ms` avisos, `220 ms` entrada de paneles con `cubic-bezier(0.2, 0, 0, 1)`. Detener suscripciones de frames al completar `1.0` y saltar directo al estado final si la preferencia del sistema solicita reducir movimiento.

---

## 6. Lista de verificación antes de entregar código

- [ ] ¿Existen literales HEX (`#...`) o `Color::from_rgb8(...)` fuera de `src/tinku.rs`? *(Debe ser NO).*
- [ ] ¿Aparece alguno de los colores prohibidos (`#111824`, `#192231`, `#283344`, `#192D59`, `#102936`, o `#0B1019` como fondo oscuro general)? *(Debe ser NO).*
- [ ] ¿El fondo principal y el lienzo Dark usan `#000000` y las superficies usan `#0C0C0C` / `#101010` / `#191919`? *(Debe ser SÍ).*
- [ ] ¿Los bordes por defecto en reposo usan solo `--line` de `1 px`, con `--line-strong` reservado para hover o énfasis puntual? *(Debe ser SÍ).*
- [ ] ¿La pestaña de navegación activa usa `#F5F7FA` con texto `#0B1019` en Dark y `#E4ECFF` con texto `#193EBC` en Light? *(Debe ser SÍ).*
- [ ] ¿Los documentos PDF e imágenes conservan su color original sin invertirse en modo Dark? *(Debe ser SÍ).*
- [ ] ¿Todos los controles implementan los estados `Active`, `Hovered`, `Pressed`, `Selected`, `Disabled` y `Focused` con contraste WCAG AA? *(Debe ser SÍ).*
