# Licencias y derechos de los recursos multimedia

Este documento recoge el origen, la autoría y la licencia de cada recurso multimedia de MarkGic, y qué tratamiento se le ha aplicado.

- Archivos originales: `/media-bruto`
- Archivos optimizados para la web: `/src/media`

## Resumen

| Recurso | Archivo final | Origen | Autoría | Licencia |
|---|---|---|---|---|
| Foto "Crea tu mazo" | `src/media/img/crear-mazo.webp` | Generada con IA (Google Gemini) | Valentina Solar (prompt) | CC0 1.0 (ver nota) |
| Foto "Últimas ediciones" | `src/media/img/ultimas-ediciones.webp` | Generada con IA (Google Gemini) | Valentina Solar (prompt) | CC0 1.0 (ver nota) |
| Foto "Intercambia" | `src/media/img/intercambia-cartas.webp` | Generada con IA (Google Gemini) | Valentina Solar (prompt) | CC0 1.0 (ver nota) |
| Logo / favicon | `src/media/img/logo-markgic.svg` | Diseño propio (Figma) | Valentina Solar | CC BY 4.0 |
| Vídeo de cabecera | `src/media/video/cabecera.mp4` | Grabación propia (iPhone) | Valentina Solar | CC BY 4.0 |
| Póster del vídeo | `src/media/img/cabecera-poster.webp` | Fotograma del vídeo propio | Valentina Solar | CC BY 4.0 |
| Carta del login | `src/media/img/carta-login.png` | Diseño propio (Figma) | Valentina Solar | Ver nota |
| Sonido de estrellas | `src/media/audio/stars.ogg` y `stars.mp3` | Freesound | Qvantor | CC0 1.0 |

---

## Imágenes

### Fotografías de las tarjetas (generadas con IA)

- **Herramienta:** Google Gemini
- **Fecha de generación:** 23/11/2026
- **Autoría:** imágenes generadas con inteligencia artificial a partir de prompts escritos por Valentina Solar.
- **Contenido de cada imagen:**
  - Crea tu mazo: una mano sujetando en abanico cuatro cartas de tierra básica de Magic (Llanura, Pantano, Montaña e Isla) sobre fondo negro.
  - Últimas ediciones: cajas y sobres de colección de una edición de Magic sobre la mesa de una tienda de juegos.
  - Intercambia: jugadores sentados en mesas largas durante un torneo, intercambiando y jugando cartas.
- **Licencia y justificación:** según los términos de uso de Google, el usuario puede utilizar el contenido que genera. Las publico bajo **CC0 1.0** (dominio público) para que no haya restricciones sobre su uso.
- **Nota:** las imágenes muestran cartas y productos de *Magic: The Gathering*, marca registrada de Wizards of the Coast. Se usan solo como ilustración temática en un proyecto educativo.

**Tratamiento (GIMP):** recorte a proporción 4:3, reescalado a 800 × 600 px con interpolación NoHalo, y exportación a WebP con calidad 75 y sin metadatos.

| Foto | Original | Final | Ahorro |
|---|---|---|---|
| Crea tu mazo | 2,45 MB (PNG) | 41 KB | 98,4 % |
| Intercambia | 745 KB (JPG) | 41 KB | 94,5 % |
| Últimas ediciones | 893 KB (JPG) | 76 KB | 91,5 % |
| **Total** | **≈ 4,1 MB** | **158 KB** | **≈ 96 %** |

### Logo / favicon

- **Origen:** diseño propio creado en Figma (monograma "M" del logotipo de MarkGic).
- **Autora:** Valentina Solar
- **Licencia:** CC BY 4.0
- **Tipografía:** Inknut Antiqua, de Google Fonts, bajo licencia **SIL Open Font License 1.1**, que permite su uso en logotipos. El texto se ha convertido en trazados ("contornear texto") para que el SVG no dependa de la fuente.
- **Tratamiento:** exportado de Figma sin atributos `id` y limpiado con SVGOMG. Ha pasado de 369 a 329 bytes sin cambios visibles.

### Carta del login

- **Origen:** diseño propio en Figma (práctica RA1), inspirado en el reverso de las cartas de *Magic: The Gathering*.
- **Autora:** Valentina Solar
- **Nota:** el diseño original del reverso de las cartas de Magic pertenece a Wizards of the Coast. Se ha usado como referencia visual en un proyecto educativo sin fines comerciales.

---

## Vídeo

- **Origen:** grabación propia con iPhone.
- **Autora:** Valentina Solar
- **Fecha:** 27/11/2026
- **Licencia:** CC BY 4.0
- **Nota:** las cartas que aparecen son de *Magic: The Gathering* (Wizards of the Coast). La grabación es propia, pero el diseño de las cartas no.

**Tratamiento:**

| Paso | Archivo | Detalles | Peso |
|---|---|---|---|
| 1. Original | `media-bruto/video/cabecera-original.mov` | 4K (3840 × 2160), HEVC, ~14.800 kbps, 6 s, con audio | 12,4 MB |
| 2. Editado (Clipchamp) | `media-bruto/video/cabecera-editado.mp4` | Cámara lenta al 50 % y desenfoque, 1080p, 11 s | 4,2 MB |
| 3. Optimizado (HandBrake) | `src/media/video/cabecera.mp4` | 1280 × 720, H.264, 1.000 kbps a 2 pasadas, 30 fps, sin audio, optimizado para web | 1,4 MB |

Reducción total respecto al original: **89 %**.

- Se convierte a **H.264** porque, a diferencia de HEVC, funciona en todos los navegadores.
- Se **quita el audio** porque es un vídeo de fondo que se reproduce silenciado.
- **"Optimizado para web"** coloca la información del archivo al principio, para que el vídeo empiece a reproducirse antes de descargarse entero.

**Póster:** fotograma del propio vídeo, reescalado a 1280 × 720 en GIMP y exportado a WebP con calidad 70.

---

## Audio

- **Origen:** Freesound
- **URL:** https://freesound.org/people/Qvantor/sounds/878607/
- **Título original:** Three Stars Rating
- **Autor:** Qvantor
- **Licencia:** **CC0 1.0** (dominio público)
- **Justificación:** CC0 permite copiar, modificar y usar el sonido, también con fines comerciales, sin pedir permiso. Aunque no es obligatorio, se cita al autor como buena práctica.
- **Coherencia con el UI Kit:** tres destellos que suben de tono, un sonido "mágico" que encaja con la temática de Magic.

**Tratamiento (Audacity):** recorte del silencio, normalización a -1 dB, fundido de entrada y de salida, y mezcla a mono.

| Formato | Archivo | Detalles | Peso |
|---|---|---|---|
| Original | `media-bruto/audio/stars.wav` | WAV sin comprimir, 2,29 s | 645 KB |
| OGG | `src/media/audio/stars.ogg` | OGG Vorbis, calidad 4 (~128 kbps) | 33 KB |
| MP3 | `src/media/audio/stars.mp3` | MP3, 128 kbps constante | 38 KB |

Se exporta en dos formatos por compatibilidad: OGG es un formato libre y sin patentes, y MP3 funciona en todos los navegadores, incluido Safari.

---

## Otros recursos de terceros

| Recurso | Uso | Licencia |
|---|---|---|
| Bootstrap 5.3.8 | Framework CSS y JS | MIT |
| Bootstrap Icons 1.11.3 | Iconos del carrito y del usuario | MIT |
| Inter (Google Fonts) | Tipografía del texto | SIL Open Font License 1.1 |
| Inknut Antiqua (Google Fonts) | Tipografía de títulos y logo | SIL Open Font License 1.1 |