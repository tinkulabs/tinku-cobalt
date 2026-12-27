# Tinku Web · Movimiento, profundidad y narrativa de producto

**Guía para agentes IA y equipos de diseño · v1.1 · Web y presentaciones 16:9**

Usa esta guía para trasladar la experiencia de [tinkulabs.com](https://tinkulabs.com/) a otro producto. La firma visual es **una figura de líneas que cambia de significado al desplazarse**. Primero acompaña una promesa, después ocupa el centro para explicar el cambio y finalmente deja espacio a una acción. El usuario puede recorrer esa historia en ambos sentidos.

[Abrir la demostración interactiva](./tinku-web-motion.html) · [Ver los destellos laterales](./tinku-web-motion.html#profundidad) · [Sistema Web](https://design.tinkulabs.com/web/) · [Reglas para IA](https://design.tinkulabs.com/web/llms.txt) · [Tokens CSS](https://design.tinkulabs.com/web/tokens.css) · [Identidad](https://design.tinkulabs.com/identidad#web)

## 1. Instrucción lista para copiar

Adjunta este Markdown. Sustituye los campos entre corchetes. El HTML es una referencia visual opcional.

```text
Diseña e implementa [landing / presentación interactiva / diapositivas / PDF]
para [producto]. Audiencia: [quién]. Problema: [situación concreta].
Resultado verificable: [beneficio]. Acción principal: [verbo + destino].
Capacidades reales: [lista]. Evidencias y recursos autorizados: [lista].
Idioma: [es]. Perfil: [web / landing]. Tema: [ambos / oscuro / claro].
Tecnología o formato de entrega: [stack, archivo o herramienta].

Usa TINKU-WEB-MOTION.md como especificación. Para replicar la home de
Tinku Labs usa el perfil landing; en otros casos sin perfil usa web.
En landing incluye los dos destellos laterales del §7.1: variante indigo
en el proceso y subtle en los recursos. Conserva su parallax opuesto,
el centro negro en tema oscuro y el fundido independiente por sección.
Aplica los tokens oficiales de Tinku. No crees una paleta ni cambies el
tema global. Deriva del producto la figura inicial, la transformación y
el estado final. Conserva el ritmo y los intervalos de esta guía.

Entrega una pieza funcional con este recorrido:
1. Promesa en 2–3 líneas + una acción útil visible desde el inicio.
2. La misma figura se centra, se transforma y enmarca una frase puente.
3. La figura se abre y descubre una demostración o la acción principal.
4. Explica las capacidades con capítulos y una ilustración persistente.
5. Cierra con evidencia disponible, tres pasos y la próxima acción.

En web usa scroll nativo reversible, saltos por capítulo, móvil y una
versión lineal accesible. En diapositivas traduce los hitos a avances
manuales; entrega también estados finales legibles sin animación.
Usa copy específico. No inventes clientes, cifras, enlaces ni funciones.
Si falta un recurso, marca el pendiente y deja una composición utilizable.
Incluye el mapa escena → mensaje → transformación → acción y comprueba
los criterios del apartado 11 en el formato entregado.
```

**Ejemplo de entrada:** «Landing para un producto que ordena facturas. Dirigida a contabilidad. Problema: llegan por distintos canales. Resultado: una bandeja de revisión. Capacidades: importar, revisar y exportar. CTA: “Ver el flujo” → `#flujo`. Perfil web, ambos temas. Sin testimonios disponibles».

**Interpretación esperada:** «Tus facturas, en una sola bandeja.» a la izquierda; hojas delineadas a la derecha. Las hojas convergen en el centro mientras aparece «De archivos sueltos / a una sola vista». Los contornos se abren y revelan una vista de revisión con el CTA. Después, el mismo trazo pasa de documento a marca de revisión y a archivo exportado. No añadir un chat si el producto no conversa.

## 2. Contrato de diseño y prioridades

1. **Norma:** accesibilidad, contenido real, [contrato Web](https://design.tinkulabs.com/web/llms.txt) y [paleta global](https://design.tinkulabs.com/color) ([tokens JSON](https://design.tinkulabs.com/design-tokens.json)).
2. **Referencia medida:** los intervalos, dimensiones y resortes indicados como «landing» proceden del frontend de Tinku Labs. Usa ese comportamiento para el movimiento.
3. **Adaptación:** las reglas para diapositivas y el perfil web traducen la referencia a otros soportes. No presentes estas recomendaciones como valores extraídos del sitio.

| Decisión | `web` · por defecto para productos nuevos | `landing` · si se pide la composición de la home |
|---|---|---|
| Titulares / marca | Poppins 700 | Inter 500 en titulares grandes; Space Grotesk 700 en marca y subtítulos de pasos |
| Texto, botones, cifras | Inter 400/500/600, cifras tabulares | Inter 400/500/600; índice de portada monoespaciado |
| Ancho de contenido | `min(87%, 1260px)`; elegir máximo entre 1170 y 1260 px | `min(87%, 1320px)` |
| Portada | Placa editorial `--primary`, motivo Encuentro a la derecha, texto `--on-primary`, CTA `--sillar` con texto `--obsidian` | Lienzo `--background`, texto `--ink`, fragmento `--accent`, CTA `--primary` / `--on-primary` |
| Navegación | Superior sticky, texto limpio, indicador deslizante de 2 px | La home tiene cabecera fija y controles de escena en el borde inferior |
| Profundidad lateral | Contornos neutros `--line` sin brillo | Dos halos difusos animados por sección (§7.1) |

No mezcles pesos de los dos perfiles en un mismo titular. En ambos perfiles, conserva los tokens de las superficies y los controles. **En `landing`, los destellos son una capa decorativa local** sobre el fondo, con los valores originales de `ParallaxSection`. No conviertas sus colores en tokens de interfaz ni los apliques a tarjetas, navegación o paneles. En `web`, usa los contornos neutros del contrato Web.

### Roles de color

| Uso | Token semántico |
|---|---|
| Página, lienzo, panel, elevación | `--background`, `--canvas`, `--surface`, `--raised` |
| Título, explicación, iconos y palabra destacada | `--ink`, `--muted`, `--icon`, `--accent` |
| Borde en reposo (1 px) / hover / foco | `--line` / `--line-strong` / `--focus` |
| Primario en superficie neutra | `--primary` → `--primary-hover` → `--primary-pressed`; texto `--on-primary` |
| Secundario | `--surface` → `--surface-hover` → `--surface-pressed`; texto `--ink` |
| Función real de IA | `--ai`, `--ai-surface`, `--ai-border`. Evitar cian en decoración genérica. |
| Indicador Web de 2 px | `--ink` en oscuro, `--accent` en claro. No usar una pastilla negra en claro. |

En Tailwind v4 descarga `tokens.css` e impórtalo una vez en el punto de entrada CSS; ya incluye `@import "tailwindcss"` y `@theme inline`. Ejemplo de composición: `bg-background text-ink`, `font-brand font-bold`, `font-sans text-muted`, `bg-primary text-on-primary hover:bg-primary-hover`. Carga las fuentes: declarar la familia no descarga archivos. Para CSS plano o Tailwind v3 consume las variables semánticas del tema anfitrión. No pegues directivas de v4 en v3.

La hoja Web reconoce `data-theme="dark|light"` y `data-mantine-color-scheme="dark|light"`. Conecta un único estado de tema y sigue el [mapeo obligatorio de bordes](https://design.tinkulabs.com/color#bordes) para Tailwind y Mantine. Si usas canvas, vuelve a leer los tokens con `getComputedStyle` cuando cambie ese estado. Mantén los colores originales de capturas y documentos.

## 3. Composición antes de animar

Construye primero el estado lineal. El título, la explicación y el enlace principal deben funcionar sin ejecutar JavaScript. Añade movimiento solo cuando la composición esté resuelta.

| Bloque | Composición y jerarquía |
|---|---|
| Cabecera | Marca izquierda, enlaces centrales, tema y acción derecha. Referencia: 84 px, 72 px hasta 1070 px. Reserva su altura al navegar a anclas. |
| Portada | Dos mitades; promesa y acción a la izquierda, una sola figura a la derecha. Una frase de apoyo de 1–3 líneas. Un fragmento destacado. Nada crucial debajo del primer pliegue. |
| Puente | Dos fragmentos de una oración a ambos lados del centro libre. En móvil, uno arriba y otro abajo. El centro pertenece a la transformación. |
| Acción | Pregunta o resultado breve, alineación central. Control de ejemplo de `min(100%,37rem)`; en la primera escena `min(47%,32rem)`. Mantén el valor escrito por el usuario al volver. |
| Capacidades | Dos columnas `49fr 50fr`, separación 1%. Etiqueta «Capacidades · 01 / 03», título, explicación, un enlace. Misma caja para todos los capítulos. |
| Evidencia | Franja de clientes, resultado o captura verificable. Si no hay datos, omite el bloque sin reservar hueco. |
| Proceso | Tres columnas, separación `1.15rem`, línea superior de 1 px, ordinal grande, título y explicación. Evita envolver cada texto en una tarjeta. |
| Recursos y cierre | Hasta tres filas de recursos reales. Panel final de radio `1.6rem`, padding `clamp(2rem,5vw,5rem)`, una acción primaria y, si aporta valor, una secundaria. |

**Escala de referencia de la landing** (tamaño / interlineado; `1rem` normalmente equivale a 16 px):

| Rol | CSS | Ajuste |
|---|---|---|
| H1 | `clamp(3rem,min(6vw,10svh),5.75rem)` / `1.02` | `-0.06em`, 500 |
| Puente | `clamp(2.5rem,4.4vw,5rem)` / `1.02` | Tracking variable, ver §5 |
| Pregunta final | `clamp(3rem,5.5vw,5.5rem)` / `1.02` | Dos líneas, `8svh` hasta la acción |
| Título de capítulo | `clamp(2.65rem,min(5.8vw,10svh),5.6rem)` / `1.03` | Destacar la segunda línea |
| Título de sección | `clamp(2.45rem,4.4vw,4.5rem)` / `1.05` | Hasta `17ch`, `text-wrap:balance` |
| Apoyo de portada | `clamp(1rem,1.25vw,1.2rem)` / `1.58` | `max-width:min(39vw,29rem)` |
| Apoyo de capítulo | `clamp(1.05rem,1.4vw,1.3rem)` / `1.6` | Hasta `34rem`, `text-wrap:pretty` |
| Ordinal de paso | `clamp(3rem,5vw,5rem)` / `1` | Inter 400, `-0.075em` |
| Etiqueta / botón | `0.85rem` / `0.94rem` respectivamente | 600; etiqueta precedida por línea de `1.5rem × 1px` |

En `web`, empieza con la misma escala y ajusta Poppins a `-0.04em` y `1.06` de interlineado. Comprueba los acentos y las palabras largas. Separa secciones con `clamp(4.25rem,7.5vw,8rem)` arriba y abajo; deja `clamp(2rem,4vw,4rem)` entre introducción y contenido. Controles Web de 38–44 px, preferir 44 px en táctil, radio `0.8rem`, iconos lineales de 17–20 px y separación `0.55rem`.

## 4. Parámetros de movimiento para IA

Bloque JSON reutilizable. Las duraciones están en **ms**, los recorridos sin unidad en **px** y el progreso en **fracciones**, no segundos. Para Framer Motion divide los tiempos en ms por 1000. Las tuplas de `hero.tracks` significan `[puntosDeProgreso, valoresDeSalida]`.

```json
{
  "easeOut": [0.22, 1, 0.36, 1],
  "hero": {
    "heightSvh": 325,
    "heightSvhAt650": 275,
    "stageSvh": 100,
    "simpleMaxHeightPx": 629,
    "spring": { "stiffness": 160, "damping": 28, "mass": 0.7 },
    "sceneStarts": [0, 0.18, 0.55],
    "jumpTargets": [0, 0.36, 1],
    "tracks": {
      "morph": [[0.015, 0.2], [0, 1]],
      "shift": [[0.025, 0.2], [0, 1]],
      "introOpacity": [[0.025, 0.14], [1, 0]],
      "introY": [[0, 0.2], [0, -45]],
      "figureOpacity": [[0.2, 0.28], [1, 0]],
      "bridgeOpacity": [[0.17, 0.28, 0.43, 0.55], [0, 1, 1, 0]],
      "bridgeTrackingEm": [[0.18, 0.55], [-0.075, -0.035]],
      "questionOpacity": [[0.55, 0.67], [0, 1]],
      "questionY": [[0.55, 0.7], [36, 0]],
      "actionOpacity": [[0.04, 0.16, 0.56, 0.7], [1, 0, 0, 1]],
      "exampleFraction": [[0.7, 0.97], [0, 1]]
    }
  },
  "chapters": {
    "simpleMaxHeightPx": 599,
    "spring": { "stiffness": 160, "damping": 27, "mass": 0.7 },
    "exit": { "fadeMs": 160, "moveMs": 260 },
    "enter": { "fadeMs": 420, "fadeDelayMs": 160, "moveMs": 560, "moveDelayMs": 120 },
    "travelRem": 2.5
  },
  "contour": { "start": 0.08, "stagger": 0.018, "span": 0.68, "pulseMs": 7000 },
  "depth": { "default": 32, "process": 22, "closing": 20 },
  "sideGlows": {
    "profile": "landing",
    "variants": { "process": "indigo", "resources": "subtle", "default": "cobalt" },
    "offset": ["start end", "end start"],
    "opacity": [[0, 0.18, 0.82, 1], [0, 1, 1, 0]],
    "left": { "sizeRem": 36, "leftRem": -6, "topPercent": 8, "blurPx": 75, "yPercent": [-16, 24] },
    "right": { "sizeRem": 34, "rightRem": -6, "topPercent": 24, "blurPx": 80, "yPercent": [22, -18] },
    "reducedMotion": "off"
  },
  "reveal": { "y": 28, "durationMs": 620, "threshold": 0.16, "once": true },
  "item": { "y": 26, "durationMs": 580, "threshold": 0.14, "once": true },
  "tilt": { "degrees": 14, "scale": 1.035, "perspectivePx": 850, "stiffness": 105, "damping": 18 }
}
```

**Tres relojes diferentes:** el desplazamiento decide dónde está la historia; el tiempo en ms suaviza una entrada discreta; el puntero añade respuesta local. No lances la narración completa con un temporizador. Si se invierte el scroll, la figura debe volver por el mismo camino.

## 5. Portada de tres escenas

### 5.1 Medir el progreso

Usa un contenedor alto y una escena interior `position:sticky; top:0; height:100svh; overflow:hidden; isolation:isolate`. Mantén libre de `overflow:auto/hidden` a los ancestros que romperían el sticky. Mide el contenedor estable, nunca la figura transformada. En Motion: `useScroll({target, offset:["start start","end end"]})` y después `useSpring` con el resorte del hero.

```js
const clamp = x => Math.min(1, Math.max(0, x));
const unit = (x, a, b) => clamp((x - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = t => t * t * (3 - 2 * t);
// rect = contenedor exterior; H = altura visible de la escena.
const pinned = (rect, H) => clamp(-rect.top / Math.max(1, rect.height - H));
// Otra medida para secciones que atraviesan el viewport, sin fijarse.
const crossing = (rect, H) => clamp((H - rect.top) / (H + rect.height));
```

Interpola linealmente entre pares consecutivos de cada pista y conserva los extremos fuera de rango. Reserva `smoothstep` para el cambio de silueta y la geometría orbital. Para saltar a un hito `j`, usa `scrollY + rect.top + (rect.height - H) * j`. Recalcula al cambiar de tamaño. No captures `wheel`, `touchmove` ni teclas de navegación.

### 5.2 Qué se ve en cada momento

| Progreso suavizado `p` | Comportamiento visible |
|---|---|
| `0 → .025` | La promesa ya es legible al cargar. Figura al 75.5% del ancho del contenedor y 50% del alto. El cambio de contorno comienza a prepararse en `.015`. |
| `.025 → .20` | La figura viaja al centro. El texto sube hasta −45 px y desaparece en `.14`; la acción se oculta entre `.04` y `.16`. El puente empieza a aparecer en `.17`. |
| `.20 → .28` | La figura ya circular cede el lugar a las órbitas. Cruza las opacidades sobre el mismo centro y radio. No debe percibirse un corte entre SVG y canvas. |
| `.28 → .43` | Frase puente completamente visible. Los anillos terminan de expandirse en `.40`. El espacio entre letras se abre suavemente. |
| `.40 → .69` | Las órbitas se inclinan. El puente y el punto central desaparecen entre `.43` y `.55`. El centro queda libre para leer. |
| `.55 → .70` | La pregunta sube de +36 a 0 px. Recupera la acción centrada. Si era un campo, conserva el mismo valor y no restablezcas el foco automáticamente. |
| `.70 → .97 → 1` | Muestra un ejemplo vinculado al scroll: `texto.slice(0, round(longitud * fracción))`. Ocúltalo al enfocar o escribir. No escribas en el valor real, no envíes nada. Conserva el estado final hasta que salga la sección. |

El índice activo se decide en `.18` y `.55`; los botones **01 / 02 / 03** saltan a `0 / .36 / 1`, donde el mensaje está asentado. Marca `aria-current="step"`. El trazo junto al número crece de `1rem` a `3.8rem` en 450 ms. Ofrece un enlace visible para saltar a la siguiente sección.

### 5.3 Firma gráfica: contorno → anillos → espacio de acción

1. **Origen.** En la home, la ilustración deriva de la silueta del oso. El [isotipo oficial](https://design.tinkulabs.com/images/tinku-bear.svg) de cabecera es independiente; conserva sus proporciones. Para otro producto, dibuja una metáfora propia y reconocible: páginas, rutas, señales, nodos. No deformes el logotipo de navegación.
2. **Dibujo.** SVG `viewBox="0 0 510 500"`, centro `(255,250)`, sin relleno, `stroke="currentColor"`, grosor `1.5`, uniones redondas. Diez trayectorias cerradas para la portada; 24 segmentos Bézier cúbicos por trayectoria. Referencia sobre neutro: `--primary` a `.62` en claro; `--ink` a `.55` en oscuro. En placa cobalto usa `--on-primary`.
3. **Correspondencia.** Mismo número y orden de comandos, inicio arriba, recorrido hacia la izquierda, mismo sentido y centro en cada estado. Muestrea contornos irregulares por distancia de perímetro. Para puntos cíclicos `P`, los controles del segmento `i → i+1` son `P[i]+(P[i+1]−P[i−1])/6` y `P[i+1]−(P[i+2]−P[i])/6`. Si las formas no son compatibles, usa un fundido entre imágenes estáticas antes que un morph roto.
4. **Desfase.** Para el trazo `i` desde cero: `t = clamp((morph − .08 − i*.018)/.68)`. Interpola cada coordenada con `smoothstep(t)`. El radio de destino es `(10−i)*22.5`. Así la periferia responde antes que el centro.
5. **Respiración opcional.** `7s ease-in-out infinite`, retraso `−i*0.4s`, origen central, opacidad `.78 → 1 → .78`; escala `.985 → 1.015 → .985`. Multiplica la amplitud `.015` por `1−shift` para que los aros encajen al llegar al centro. Detén el bucle fuera de pantalla y ofrece pausa si es continuo.
6. **Viaje.** En escritorio interpola el ancho de `min(52% del contenedor,74svh)` a `min(60vw,60svh)` y el desplazamiento horizontal de `+25.5%` a `0`. Mantén centrado el dibujo con `translate(-50%,-50%)`. Anida viaje, escala, inclinación y trazos para no sobrescribir `transform`.

### 5.4 Geometría orbital reproducible (opcional)

El campo sigue al scroll. `W,H` son píxeles CSS del escenario, `u=min(W,H)`, `r=1…18`. `ramp(p,a,b)=smoothstep(unit(p,a,b))`. Todas las funciones trigonométricas usan radianes.

```text
base       = 0.6 * 22.5 / 510 / 0.098
expand(p)  = base + (1 - base) * ramp(p, .20, .40)
scaleSVG   = expand(min(p, .28)) / base
appear     = ramp(p, .20, .28)
tilt       = ramp(p, .40, .69)
rx(r)      = u * expand(p) * (.098*r + tilt*.005*r*r)
ry(r)      = rx(r) * (1 - .65*tilt)
cx         = W/2
cy(r)      = H/2 + tilt*H * (.48*exp(-.26*r) - .06)
alpha(r)   = appear * (.31 - .014*r)
```

Trazo de `0.9px`. La primera separación al relevo es `u*.6*22.5/510`; si cambia el `viewBox`, recalcula `base`. Para simular profundidad, une 36 meridianos con 72 muestras de radio `1/4…18`, opacidad `.115*tilt`. Las partículas de referencia son 400 puntos de posición inicial estable, tamaño `s=random()^4+.28`, opacidad `.3*s`; `y=((yInicial+1−p*s*.12)%1)*H`. No vuelvas a sortearlos al desplazar.

Satélites opcionales en anillos `i=2,4,6`: `ángulo=tiempoMs*.0006/i + 2*i + 4*p`. Retira el punto central en `.43–.55` y oculta puntos que atraviesen el texto. En modo oscuro dibuja líneas y puntos neutros sin halo. Si el dispositivo no sostiene el dibujo, elimina primero partículas y meridianos; conserva el relevo y el centro libre.

## 6. Capítulos de producto con ilustración persistente

La referencia tiene seis servicios. Elige el número real de capacidades; para un producto breve suelen bastar tres. Con una sola, muestra un bloque normal.

1. Para `N ≥ 2`, altura exterior `N * 100svh`, escenario sticky de `100svh` como mínimo, padding `6rem 0 5rem`. Arte a la derecha de ancho `min(100%,76svh,100svh - 11rem)`.
2. Calcula `q = pinned(rect,H) * (N−1)`. El texto activo es `round(q)` **sin resorte**. El arte usa `q` con el resorte de capítulos. Para el salto `i`, usa `i/(N−1)`. Tras el último capítulo, avanza al siguiente bloque.
3. Apila los textos en la misma celda. Al avanzar, el anterior sale hacia `−2.5rem`, el siguiente entra desde `+2.5rem`. Al retroceder se invierte. Salida: opacidad en 160 ms y traslado en 260 ms, `ease`. Entrada: opacidad en 420 ms con espera de 160 ms; traslado en 560 ms con espera de 120 ms y curva `[.22,1,.36,1]`.
4. Mantén el SVG montado. En la home son 12 líneas de 48 segmentos por estado. Para el valor suavizado `v`, usa `paso=min(N−2,max(0,floor(v)))`, `morph=v−paso` y el desfase del §5.3. Interpola entre `paso` y `paso+1`. En el último estado deben completarse todos los trazos.
5. Botonera inferior con números tabulares, etiqueta subrayada y cambio de color en 200 ms. Cada botón tiene nombre accesible. Solo el capítulo activo recibe interacción (`inert` para el resto); no basta con `opacity:0`. En versión lineal retira todos los `inert`.

## 7. Parallax, entradas y respuesta al puntero

### Profundidad de una sección normal

Mide **cada bloque**, no la página completa. En Motion: `offset:["start end","end start"]`. Usa `p=crossing(rect,H)`: empieza al entrar por abajo, vale `.5` al coincidir los centros y termina al salir por arriba. Sin resorte adicional.

| Plano | Inicio → centro → fin | Aplicación |
|---|---|---|
| Fondo izquierdo | `−16% → 4% → 24%` | Caja de `36rem`, izquierda `−6rem`, arriba `8%` |
| Fondo derecho | `22% → 2% → −18%` | Caja de `34rem`, derecha `−6rem`, arriba `24%` |
| Opacidad de ambos fondos | `[0,.18,.82,1] → [0,1,1,0]` | Solo decoración; nunca aplicar al texto |
| Grupo de contenido | `y = A*(1−2*p)` | `A=22px` proceso, `20px` cierre, `32px` genérico |
| Texto dentro del grupo | Sin parallax individual | Entrada una vez; después queda estable respecto al grupo |

Los porcentajes de traslado son relativos a la **caja de cada plano**. Calcula la profundidad del grupo de contenido por separado. Ejemplo: con `p=.25`, la retícula de proceso está a `+11px`; con `.75`, a `−11px`.

### 7.1 Destellos laterales de la landing · `ParallaxSection`

**Objetivo:** al llegar a «Cómo trabajamos» se percibe luz índigo que entra desde fuera del borde izquierdo y azul frío desde el derecho. Al bajar, la luz izquierda desciende y la derecha asciende. En «Artículos y guías técnicas» comienza un segundo par, más tenue. Los halos se detienen al detener el scroll. El centro conserva el color de fondo y el texto se mantiene nítido.

| Variante | Dónde usarla | Aspecto |
|---|---|---|
| `indigo` | «Cómo trabajamos», pasos o metodología | Violeta hacia el azul a la izquierda; azul con transición celeste a la derecha. |
| `subtle` | «Artículos y guías técnicas», recursos | Dos luces más tenues para listas de lectura. |
| `cobalt` | Variante base de `ParallaxSection` | Cobalto a la izquierda y el mismo halo derecho de `subtle`. |

**Estructura:** el contenedor ocupa todo el ancho de la página. Coloca los halos como hermanos del contenedor centrado, nunca dentro de su `max-width`. El desenfoque se aplica a cada luz, no a la sección. Recorta en los límites de cada bloque para que no se mezcle con el siguiente.

```html
<section data-ambient="indigo">
  <div class="planes" aria-hidden="true"><div></div><div></div></div>
  <div class="wrap"><!-- Título y pasos del proceso --></div>
</section>
```

**CSS de referencia para `landing`.** Aplica `data-profile="landing"` en el elemento raíz. Los RGBA son las paradas originales del efecto y quedan encapsulados en `--halo-left` y `--halo-right`. El desenfoque es constante; anima solo la posición y la opacidad.

```css
[data-ambient] {
  position: relative;
  overflow: clip;
  background: var(--background);
  --halo-left: radial-gradient(ellipse at 0% 50%, rgba(66,87,245,.22) 0%, rgba(55,54,255,.08) 42%, transparent 72%);
  --halo-right: radial-gradient(ellipse at 100% 50%, rgba(99,102,241,.18) 0%, transparent 70%);
}
[data-ambient="indigo"] {
  --halo-left: radial-gradient(ellipse at 0% 50%, rgba(91,66,255,.24) 0%, rgba(55,54,255,.1) 40%, transparent 72%);
  --halo-right: radial-gradient(ellipse at 100% 50%, rgba(82,104,255,.2) 0%, rgba(56,189,248,.08) 45%, transparent 72%);
}
[data-ambient="subtle"] {
  --halo-left: radial-gradient(ellipse at 0% 50%, rgba(82,104,255,.16) 0%, transparent 70%);
}
[data-ambient] > .wrap { position: relative; z-index: 1; }
.planes { position: absolute; inset: 0; pointer-events: none; opacity: 0; }
.planes > div { position: absolute; aspect-ratio: 1; }
[data-profile="landing"] .planes > :first-child {
  left: -6rem; top: 8%; width: 36rem;
  background: var(--halo-left); filter: blur(75px);
}
[data-profile="landing"] .planes > :last-child {
  right: -6rem; top: 24%; width: 34rem;
  background: var(--halo-right); filter: blur(80px);
}
@media (prefers-reduced-motion: reduce), print {
  .planes { display: none; }
}
```

**Movimiento:** usa `crossing` y `unit` del §5.1. Llama a esta función al montar, al cambiar el tamaño y desde el `requestAnimationFrame` de scroll. Si se prefiere movimiento reducido, omite la actualización. En Motion, las tres salidas equivalen a `useTransform` con los intervalos del JSON.

```js
function updateSideGlows() {
  const sections = [...document.querySelectorAll('[data-ambient]')];
  const progress = sections.map(section => crossing(section.getBoundingClientRect(), innerHeight));
  sections.forEach((section, i) => {
    const planes = section.querySelector('.planes');
    const p = progress[i];
    planes.style.opacity = unit(p, 0, .18) * (1 - unit(p, .82, 1));
    planes.firstElementChild.style.transform = `translateY(${-16 + 40*p}%)`;
    planes.lastElementChild.style.transform = `translateY(${22 - 40*p}%)`;
  });
}
```

**Verificación:** con `p=.5` la capa tiene opacidad `1`, el halo izquierdo se desplaza `+4%` y el derecho `+2%` desde sus posiciones iniciales de CSS. Con `p=.09` o `.91` la capa tiene opacidad `.5`. No uses un fondo fijo global, un pulso automático ni un efecto que siga al cursor. En una diapositiva estática conserva el estado de `p=.5`.

### Entradas al viewport

Una sola vez por elemento, curva `cubic-bezier(.22,1,.36,1)`. El umbral es la fracción visible del elemento. Si un bloque es muy alto, observa un encabezado o un marcador alcanzable.

| Elemento | Estado inicial → final | Duración / umbral | Desfase |
|---|---|---|---|
| Introducción | Opacidad `0→1`, Y `28→0` | 620 ms / 16% | 0 |
| Evidencia | Igual, Y `18→0` | 620 ms / 16% | 0 |
| Paso | Opacidad `0→1`, Y `20→0` | 580 ms / 14% | `índice × 100ms` |
| Fila de recurso | Opacidad `0→1`, Y `26→0` | 580 ms / 14% | `índice × 90ms` |
| Variante inclinada opcional | Añadir `rotateX(20deg)→0`, escala `.93→1` | 950 ms / 14% | Solo piezas visuales |
| Texto secundario genérico `[data-reveal]` | Opacidad `.72→1`, Y `14→0` | 500 ms / 8% | No combinar con otra entrada |

### Microinteracciones

- **Ilustración:** solo ratón, primera escena o arte de capítulo. Coordenadas normalizadas `x,y` en `[0,1]` respecto de la caja sin transformar. `rotateX=(.5−y)*28°`, `rotateY=(x−.5)*28°`, perspectiva 850 px, escala 1.035. Resorte `105/18` (rigidez/amortiguación). Al salir, cancelar o cambiar de escena vuelve a `0°,0°,1`.
- **Cabecera:** la home pasa de transparente a fondo de navegación en los primeros 100 px de scroll. Para Web, indicador de 2 px que sigue al enlace activo. Cambio de tema: deslizar el selector en 320 ms con la curva de entrada. La flecha del CTA puede girar 45° en 300 ms.
- **Botones:** fondo y borde 180 ms, sin modificar tamaños. En el lanzador del asistente: Y `−2px` en hover, escala `.94` al presionar; sugerencias de 160 ms. Un botón normal no necesita rebote.
- **Fila editorial:** en hover o foco, línea inferior `scaleX(0→1)` desde la izquierda en 550 ms; imagen `1→1.025` en 480 ms; flecha `+45°` en 350 ms; color en 250 ms. Tarjeta interactiva alternativa: `−3px` en 240 ms. Elige un patrón.
- **Seguimiento en el cierre:** la referencia posiciona un círculo de 380 px con centro `clientX−left, clientY−top`, intensidad máxima `.14`, transparente al 68%, salida en 260 ms. En Web oscuro sustituye el halo por un trazo neutro o un cambio de borde. No coloques efectos encima del texto ni interceptes clics.
- **Firma de pie:** la referencia sigue al ratón con resorte `360/32/.6` y desvanece el efecto en 450 ms. Para una pieza de producto basta la marca estática. No dependas de hover para explicar una acción.

## 8. Móvil, accesibilidad y rendimiento

| Condición de referencia | Cambio |
|---|---|
| Ancho ≤1024 px | Cierre en columna, acciones debajo del texto. |
| ≤900 px | Capítulos en una columna, arte inferior `min(95%,36svh,26rem)`, separación `4svh`, controles numéricos con `aria-label`. Si altura ≤760 px, arte `29svh` y separación `2svh`. |
| ≤800 px | Figura de portada centrada en X, empieza a `+26%` en Y y sube al centro. Ancho inicial `min(92%,clamp(26svh,100svh - 34rem,33svh))`. Puente vertical con hueco `23svh`. |
| ≤760 px | Márgenes laterales `1.25rem`; proceso, introducción y acciones en una columna. |
| ≤650 px | Portada de `275svh`, H1 `clamp(2.7rem,min(12.4vw,7.5svh),4.75rem)`. Indicador activo `1.2rem`, inactivo `0`. |
| ≤800 px y altura ≤810 px | Prioriza el espacio vertical: H1 `min(11vw,6.2svh)`, apoyo `.9rem/1.45`, menos margen. |
| Altura ≤629 px | Portada en flujo, altura automática. Mantén la promesa y el CTA inicial. |
| Altura ≤599 px | Capítulos en lista con ilustraciones estáticas y divisores. |

**Reglas obligatorias para nuevas implementaciones:**

- Con `prefers-reduced-motion:reduce`, al imprimir o sin JavaScript, prioriza lectura lineal. Sin sticky narrativo, scroll suave, paralaje, pulsos, inclinaciones, escritura simulada ni esperas. Si el puente o la pregunta contienen información única, inclúyelos como texto estático. Muestra todas las capacidades y enlaces.
- Comprueba que el contenido cabe entre cabecera y controles con zoom, traducciones y fuentes cargadas. Si desborda, activa la versión lineal aunque el viewport supere los mínimos. Nunca reduzcas el texto hasta hacerlo ilegible.
- Un `h1`, secciones etiquetadas y jerarquía de encabezados. Los dibujos ornamentales se ocultan a lectores de pantalla. Una captura informativa necesita alternativa textual. No anuncies cada fotograma ni cada carácter del ejemplo. Mantén foco visible `2px solid var(--focus)` con offset de 3 px y una vía de salto por teclado.
- Los elementos invisibles no reciben foco. Si ocultas el control enfocado, conserva un destino lógico visible. Objetivo de contraste mínimo: 4.5:1 en texto normal, 3:1 en texto grande y elementos de interfaz necesarios. Valida ambos temas.
- Prioriza `opacity` y `transform`. Mide primero y escribe después. Usa valores de Motion o un solo `requestAnimationFrame` bajo demanda; actualiza estado React solo al cambiar índice. Reserva tamaños para evitar saltos. Si usas canvas, limita DPR a 2, observa tamaño y visibilidad, pausa en pestaña oculta y libera observadores, escuchas y frames al desmontar.
- Evita fondos fijos, scroll secuestrado, zoom global, filtros animados a pantalla completa, carruseles automáticos y animaciones por letra en títulos. Si el dispositivo va lento, retira efectos ambientales antes que contenido.

## 9. Presentaciones, demos y PDF

**Adaptación recomendada, no tiempos medidos de la home.** Diseña a 1920 × 1080 (16:9), margen horizontal 120 px y vertical 80 px. Arranca con títulos de 88–104 px, apoyo de 32–40 px y etiquetas de 24–28 px. Usa una idea por diapositiva. Mantén los mismos roles de color y tipografía del perfil elegido.

| Avance manual | Fotograma de referencia | Composición y transición |
|---|---|---|
| 01 · Promesa | Hero `p=0` | Título izquierda, figura derecha. Mostrar el primer fotograma completo. |
| 02 · Transformación | `p=.36` | Mover la misma figura al centro y convertirla en anillos en 800 ms. Frase puente en dos lados, entra en los últimos 420 ms. |
| 03 · Resultado | `p=1` | Abrir el centro en 700 ms. Pregunta o captura sube 36 px y aparece en 420 ms. Mostrar el ejemplo completo. |
| 04… · Capacidades | `q=0,1,…,N−1` | Una capacidad por avance. Mantener posición del arte y cambiar su forma en 680 ms; texto con salida de 160 ms y entrada de 420 ms. |
| Evidencia y pasos | `crossing=.5` | Mostrar la evidencia disponible; tres pasos con 100 ms entre entradas. Para simular profundidad mueve el fondo 16 px en sentido opuesto al grupo, una vez. |
| Cierre | Estado asentado | Pregunta breve, acción y URL legible. Si habrá proyección, mostrar el destino además de enlazarlo. |

En PowerPoint duplica la diapositiva y conserva los objetos para Transformación/Morph; en Keynote usa Movimiento mágico; en Figma usa Smart Animate con capas homónimas. Nombra las capas `art/01…10`, `copy/title`, `copy/support`, `action/main`. Si el destino no interpola trazados, funde dos SVG alineados durante 350–450 ms. Ninguna diapositiva debe avanzar sola.

Para una presentación HTML permite flechas, botones, inicio y fin; no captures teclas de campos editables. En PDF o impresión congela cada estado final, sin recortes, `sticky`, opacidad cero ni botones ficticios. Exporta una página por idea con enlaces reales. No captures una transición a medias.

## 10. Integración en el sistema Web

1. Descarga [tokens.css](https://design.tinkulabs.com/web/tokens.css) e impórtalo una vez en el punto de entrada de Tailwind v4. Carga Inter y Space Grotesk para `landing`, o Inter y Poppins para `web`.
2. Adjunta esta guía y el [contrato Web](https://design.tinkulabs.com/web/llms.txt) al implementar la landing. Conserva los nombres de `TINKU-WEB-MOTION.md` y `tinku-web-motion.html` en la misma carpeta para mantener los enlaces relativos.
3. Compara el resultado con la [demo interactiva](./tinku-web-motion.html). Puedes alternar perfiles y temas, recorrer los capítulos, revisar los [destellos laterales](./tinku-web-motion.html#profundidad) y activar la lectura lineal.

**Mapa de fuentes de la referencia** (rutas relativas a `tinkulabs_frontend/src/`):

| Patrón | Archivos |
|---|---|
| Orden, medidas, secciones | `app/page.tsx`, `app/Landing.module.css`, `app/site-design.css`, `app/layout.tsx` |
| Portada y campo | `app/LandingHero.tsx`, `app/LandingHero.module.css`, `app/OrbitField.tsx` |
| Profundidad y entradas | `app/LandingMotion.tsx`, `components/Animate/SiteContent.tsx` |
| Forma e interacción | `components/BearContours.tsx`, `components/ContourLines.tsx`, `components/ContourLines.module.css`, `components/BannerArt.tsx` |
| Capítulos | `app/ServiceStory.tsx`, `components/ScrollStory.tsx`, `components/ScrollStory.module.css`, `components/contourShapes.ts` |
| Detalles | `components/Header/Header.module.css`, `components/PostCard.module.css`, `components/pages/Home/ChatBot.module.css`, `components/Footer/FooterSignature.tsx` |

## 11. Criterios de aceptación para el agente

- [ ] Se identifica el beneficio, el producto y la próxima acción sin hacer scroll. Los datos y destinos son reales o están marcados como pendientes.
- [ ] Se declara un perfil. Los colores proceden del sistema; en oscuro el fondo general es negro puro y las superficies son neutras.
- [ ] En `p=0/.36/1` se distinguen promesa, puente y acción. En `.20–.28` los anillos comparten centro y radio. Avanzar y retroceder no duplica escenas ni reinicia campos.
- [ ] Cada salto llega a un estado legible; se puede abandonar la historia con teclado, ratón y tacto. Ningún enlace invisible recibe foco.
- [ ] En la mitad del recorrido de una sección normal, la profundidad neta del grupo es cero. Las entradas no se repiten al retroceder.
- [ ] En `landing` se ven los dos destellos de `indigo` en el proceso y `subtle` en recursos. Cada par responde a su sección, se mueve en sentidos opuestos y se oculta con movimiento reducido.
- [ ] Probar al menos 1440×900, 1024×768, 390×844, 360×740 y móvil horizontal. Verificar zoom al 200%, ambos temas, preferencia de movimiento reducido y contenido sin JS.
- [ ] Sin solapes de título, dibujo, navegación y acciones. Sin desbordamiento horizontal, parpadeos al cambiar tema ni bucles costosos fuera de vista.
- [ ] Si es una presentación, cada avance comunica una idea completa; el PDF muestra todos los mensajes y destinos sin depender de animaciones.
