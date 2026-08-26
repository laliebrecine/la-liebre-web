# Inventario de imágenes

Todo lo que hay en `img/` salió del PDF del mockup y es **provisional**.
Para reemplazar: poner el original en alta **con el mismo nombre de archivo** y
no hay que tocar el HTML ni el CSS.

## ⚠️ Fotos con marca de agua — no se pueden publicar

Son comps de banco de imágenes. Hay que licenciarlas o reemplazarlas antes
de sacar el sitio a producción.

| Archivo | Banco | ID |
|---|---|---|
| `mezcla-sonido.jpg` | Adobe Stock | 1964312342 |
| `mezcla-streaming.jpg` | Adobe Stock | 60294519 |
| `grabacion-adr.jpg` | Shutterstock | 2768538377 |
| `grabacion-locucion.jpg` | Shutterstock | 2446665013 |
| `grabacion-podcasts.jpg` | Shutterstock | 2873573435 |

Las otras siete fotos no tienen marca de agua.

## Fotos

| Archivo | Resolución | Dónde se usa | Estado |
|---|---|---|---|
| `home-hero.jpg` | 2500x1406 | Home / hero | limpia |
| `isabel-davalos.jpg` | 400x400 | Home / retrato de la cita | limpia, **baja** |
| `estudio-consola.jpg` | 1200x600 | Home banda 1 + hero de Estudio de Mezcla | limpia, **baja** |
| `home-cineclub.jpg` | 1772x1329 | Home banda 3 | limpia |
| `home-hospitality.jpg` | 4032x2268 | Home banda 4 | limpia |
| `mezcla-sonido.jpg` | 1000x563 | Estudio / Mezcla de Sonido | marca de agua |
| `mezcla-streaming.jpg` | 1000x700 | Estudio / Mezcla para Streaming | marca de agua |
| `mezcla-sala-referencia.jpg` | 4736x3552 | Estudio / Sala de Referencia | limpia |
| `grabacion-hero.jpg` | 3274x2268 | Grabación / hero | limpia |
| `grabacion-adr.jpg` | 1500x1102 | Grabación / ADR y Doblaje | marca de agua |
| `grabacion-locucion.jpg` | 1500x1099 | Grabación / Locución Comercial | marca de agua |
| `grabacion-podcasts.jpg` | 1500x1097 | Grabación / Podcasts Premium | marca de agua |

### Las dos que más urgen por resolución

- **`estudio-consola.jpg`** (1200x600) se usa en dos lugares, y en el hero de
  Estudio de Mezcla se estira a 2188x1113. Se ve blanda.
- **`isabel-davalos.jpg`** (400x400) se muestra a 340x340: alcanza a 1x, pero se
  ve borrosa en cualquier pantalla retina.

## Logos e iconos

En el PDF eran vectores, no bitmaps. Los que tienen un solo color salieron como
PNG transparente a 4x. Si aparecen los SVG originales, mejor todavía.

| Archivo | Resolución | Dónde se usa | Tipo |
|---|---|---|---|
| `logo-header.png` | 1320x420 | Wordmark de la cabecera | PNG transparente |
| `logo-liebre.png` | 1752x2056 | Logo grande del home | PNG **opaco** |
| `logo-pie.png` | 848x420 | Logo del pie | PNG transparente |
| `icono-instagram.png` | 104x104 | Iconos de Instagram del pie | PNG transparente |
| `icono-formatos.png` | 1064x1068 | Estudio / Formatos de Monitoreo | PNG transparente |
| `icono-geometria.png` | 1008x1008 | Estudio / Cualidades Geométricas | PNG transparente |
| `icono-aislamiento.png` | 1008x1008 | Estudio / Aislamiento y Silencio | PNG transparente |
| `icono-respuesta.png` | 1008x1008 | Estudio / Respuesta Plana | PNG transparente |
| `icono-fidelidad.png` | 1008x1008 | Estudio / Fidelidad Visual | PNG transparente |

`logo-liebre.png` es el único opaco: tiene dos colores (el cuadro naranja con la
liebre calada en oscuro, más "la liebre" en beige abajo), así que quedó aplanado
sobre `#1a1717`. Sobre ese fondo se ve idéntico al mockup, pero si alguna vez
cambia el color de fondo hay que reemplazarlo por el original con transparencia.
