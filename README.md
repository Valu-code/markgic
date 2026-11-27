# MarkGic

Web para comprar, vender e intercambiar cartas de Magic: The Gathering. Proyecto de Diseño de Interfaces Web (2º DAW):

- **RA2:** maquetación del diseño hecho en Figma con HTML semántico, Bootstrap 5.3, Sass y JavaScript.
- **RA3:** búsqueda, tratamiento, optimización e integración de recursos multimedia (imágenes, logo vectorial, vídeo y audio).

**Autora:** Valentina Solar

## Tecnologías

- HTML5 semántico
- Bootstrap 5.3.8 (archivos fuente Sass en local)
- Sass modular, compilado con Live Sass Compiler
- JavaScript para el modo claro/oscuro, la validación del formulario y el sonido del botón
- Bootstrap Icons y Google Fonts (Inknut Antiqua e Inter)
- Tratamiento multimedia: GIMP, Audacity, HandBrake, Clipchamp y SVGOMG

## Páginas

- `src/index.html`: página de inicio con buscador, portada con vídeo de fondo y destacados.
- `src/login.html`: inicio de sesión con validación del formulario.

## Estructura de carpetas

```
markgic/
├── media-bruto/            ← archivos multimedia originales (sin optimizar)
│   ├── img/
│   ├── audio/
│   └── video/
├── src/                    ← la aplicación web
│   ├── index.html
│   ├── login.html
│   ├── css/
│   │   └── style.css       ← generado por Sass, no se edita a mano
│   ├── js/
│   │   ├── bootstrap.bundle.min.js
│   │   └── script.js       ← modo oscuro, validación y sonido
│   ├── scss/
│   │   ├── bootstrap/      ← código fuente de Bootstrap 5.3.8
│   │   ├── partials/       ← mis estilos
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   ├── _header.scss
│   │   │   ├── _portada.scss
│   │   │   ├── _botones.scss
│   │   │   ├── _tarjetas.scss
│   │   │   ├── _footer.scss
│   │   │   ├── _login.scss
│   │   │   └── _tema-oscuro.scss
│   │   └── style.scss      ← archivo principal, solo hace @import
│   └── media/              ← archivos multimedia optimizados para la web
│       ├── img/
│       ├── audio/
│       └── video/
├── capturas/               ← capturas para este README
├── LICENCIAS.md            ← origen, autoría y licencia de cada recurso
└── README.md
```

## Cómo compilar el Sass

1. Abrir la carpeta del proyecto en VS Code.
2. Instalar la extensión **Live Sass Compiler** (de Glenn Marks).
3. Pulsar **Watch Sass** en la barra de estado. La configuración de `.vscode/settings.json` genera un único archivo: `src/css/style.css`.

También se puede compilar desde la terminal:

```bash
npx sass src/scss/style.scss src/css/style.css
```

Los avisos de "deprecated" que salen al compilar vienen del propio código de Bootstrap 5.3 (uso de `@import` y de funciones antiguas de Sass) y no afectan al resultado.

## Decisiones técnicas (RA2)

- **Variables antes de Bootstrap:** `partials/_variables.scss` se importa antes que Bootstrap. Como las variables de Bootstrap usan `!default`, toman los colores y las fuentes de MarkGic sin necesidad de `!important`.
- **Bootstrap separado de mi código:** Bootstrap vive en `src/scss/bootstrap/` y mis estilos en `src/scss/partials/`, para que se vea claro qué es de la librería y qué es propio.
- **Modo oscuro:** `script.js` cambia el atributo `data-bs-theme` de `<html>` y guarda la preferencia en `localStorage`. Los colores oscuros se definen con `$body-bg-dark` y `$body-color-dark`, y los ajustes propios con el mixin `color-mode(dark)` de Bootstrap.
- **Validación del formulario:** el formulario usa `novalidate` y los atributos de HTML5 (`required`, `minlength`). El script añade la clase `was-validated` para que Bootstrap muestre los errores con los colores de la marca.
- **Responsive:** enfoque mobile-first con la rejilla de 12 columnas (`col-12 col-md-4`), navbar con menú hamburguesa y el mixin `media-breakpoint-down(sm)` en el login.
- **Accesibilidad:** etiquetas semánticas, un solo `<h1>` por página, `label` asociados a cada campo, `aria-label` en los iconos y estilos `:focus-visible` para la navegación con teclado.

## Recursos multimedia (RA3)

Cada recurso tiene su versión original en `media-bruto/` y su versión optimizada en `src/media/`. El origen, el autor y la licencia de cada uno están en [LICENCIAS.md](LICENCIAS.md).

| Recurso | Herramienta | Antes | Después | Ahorro |
|---|---|---|---|---|
| 3 fotos de las tarjetas | GIMP | ≈ 4,1 MB (PNG/JPG) | 158 KB (WebP, 800 × 600) | ≈ 96 % |
| Logo / favicon | Figma + SVGOMG | 369 bytes | 329 bytes (SVG limpio) | 11 % |
| Vídeo de cabecera | Clipchamp + HandBrake | 12,4 MB (4K, HEVC) | 1,4 MB (720p, H.264, 1.000 kbps) | 89 % |
| Sonido del botón | Audacity | 645 KB (WAV) | 33 KB (OGG) / 38 KB (MP3) | ≈ 95 % |

Decisiones principales:

- **Imágenes en WebP:** a igual calidad visual pesa bastante menos que JPG o PNG. Se reescalan al tamaño real que ocupan en la maquetación (800 × 600, el doble del hueco, para pantallas de alta resolución). En el HTML llevan `width`, `height` y `loading="lazy"`, para reservar su hueco y cargarse solo al hacer scroll.
- **Logo en SVG:** al ser vectorial se ve nítido a cualquier tamaño. Se usa como favicon.
- **Vídeo de fondo:** en H.264 (compatible con todos los navegadores), a 720p, sin pista de audio y optimizado para web. Lleva `autoplay muted loop playsinline`, un póster en WebP mientras carga y una capa verde semitransparente para que el texto se lea bien. Si el usuario tiene activado "reducir movimiento", solo se muestra el póster (`prefers-reduced-motion`).
- **Sonido:** recortado, normalizado a -1 dB, con fundidos y en mono. Se ofrece en OGG (formato libre) y MP3 (compatible con Safari), y solo suena cuando el usuario pulsa "Ver catálogo", nunca de forma automática.

## Validación W3C

### HTML

![Validación HTML de index.html](capturas/validacion-html-index.png)

![Validación HTML de login.html](capturas/validacion-html-login.png)

### CSS

![Validación CSS](capturas/validacion-css.png)

## Capturas

![Inicio en modo claro](capturas/inicio-claro.png)

![Inicio en modo oscuro](capturas/inicio-oscuro.png)

![Versión móvil](capturas/movil.png)

![Login](capturas/login.png)