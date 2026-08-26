# Carpeta de preview

Todo el sitio nuevo vive acá. Se publica en:

    https://laliebrecine.com/preview-b4f19e2c/

La home vieja (`/index.html` en la raíz) **no se toca** y sigue siendo lo que ve
la gente que entra a laliebrecine.com.

## Qué hay

| Archivo | Estado |
|---|---|
| `index.html` | armado desde el mockup (página 1 del PDF) |
| `estudio-de-mezcla.html` | armado desde el mockup (página 2) |
| `grabacion-podcasts.html` | armado desde el mockup (página 3) |
| `productora.html` | placeholder — falta el mockup |
| `cineclub-screenings.html` | placeholder — falta el mockup |
| `hospitality.html` | placeholder — falta el mockup |
| `contacto.html` | placeholder — falta el mockup |

Los placeholders ya tienen cabecera, pie, estilos y el título de la sección:
cuando llegue el diseño se arma adentro de `<section class="pendiente">`.

## Textos provisorios

En el mosaico de 4 del home, cada cuadro muestra la foto con su etiqueta y al
pasar el mouse se vuelve naranja con una descripción. El único texto que sale
del mockup es el de **Grabación & Podcasts**; los otros tres los escribí para
llenar el hueco y están marcados en el HTML con `<!-- TEXTO PROVISORIO -->`.

También quedó marcado con un comentario el párrafo de **Locución Comercial**
(`grabacion-podcasts.html`), que en el mockup viene repetido de *Mezcla para
Streaming y Publicidad*.

- `css/estilo.css` — hoja única para todo el sitio
- `js/menu.js` — solo el menú hamburguesa de mobile
- `img/` — ver [`img/CREDITOS.md`](img/CREDITOS.md), **hay 5 fotos con marca de agua**

## Fuentes

Agenda (Font Bureau) con licencia, servida por Adobe Fonts / Typekit,
kit `bre6mdz`. No hay archivos de fuente en el repo: cada página carga

    <link rel="stylesheet" href="https://use.typekit.net/bre6mdz.css">

y el CSS pide la familia `"agenda"`. El kit trae los 7 cortes que usa el
diseño: 100, 400, 400 itálica, 500, 600, 600 itálica y 700.

Funciona en localhost sin configurar nada. **Cuando publiques, revisá que
cargue bien en laliebrecine.com**: si Adobe llegara a pedir que autorices el
dominio, se hace desde el proyecto web en fonts.adobe.com.

El tracking de la barra de navegación (`letter-spacing: 0.1386em`) está
calculado midiendo Agenda contra los anchos exactos del mockup, así que el
menú da 1465px justos como en el diseño. Si se cambia el cuerpo o la familia,
hay que recalcularlo.

## Reglas para que el pase a producción sea trivial

1. **Solo links relativos.** `css/estilo.css`, `estudio-de-mezcla.html`,
   `img/foto.jpg`. Nunca `/css/estilo.css` (con barra al inicio) ni la URL
   completa — se rompen al mover la carpeta a la raíz.
2. **Todo adentro de esta carpeta.** No referenciar `../` nunca.
3. **`noindex` en cada página nueva.** Copiar esta línea en el `<head>`:
   `<meta name="robots" content="noindex, nofollow" />`
4. **Barra de aviso** (`.aviso-preview`) en cada página, para que nadie confunda
   el preview con el sitio real.

## Ver los cambios localmente (sin publicar nada)

    python -m http.server 8000

y abrir http://localhost:8000/preview-b4f19e2c/

Si algo no se actualiza, es la caché del navegador: recargar con Ctrl+Shift+R.

## Cómo está armado el CSS

El mockup está diseñado a 1920px de ancho. Los tamaños van en `clamp()` con un
valor central en `vw` que reproduce la medida exacta del mockup a 1920 y se
achica solo en pantallas menores. Por ejemplo, un texto de 90px del mockup es
`clamp(26px, 4.69vw, 90px)`, porque 90/1920 = 4.69vw.

Hay dos cortes responsive, y el mockup no dice qué pasa en pantallas chicas,
así que de ahí para abajo son decisiones tomadas al armarlo:

- **1200px** — sólo la cabecera: el menú de 6 items pasa a hamburguesa. Va
  antes que el resto porque el `font-size` del menú toca su piso de 11px cerca
  de los 1170px y ahí deja de achicarse mientras la barra se sigue angostando;
  sin este corte el menú se le venía encima al logo.
- **900px** — el resto del layout: el mosaico de 4 columnas pasa a 2x2, las
  bandas de 2/3 + 1/3 se apilan con la foto arriba, y la cita pone la foto
  arriba del texto.

## Pasar a producción (cuando esté listo)

Desde la raíz del repo:

    git rm -r fotos logos index.html style.css script.js La_Liebre_Pres.pdf
    git mv preview-b4f19e2c/* .
    rmdir preview-b4f19e2c

Después, en las 7 páginas:
- borrar el `<div class="aviso-preview">`
- borrar los `<meta name="robots" content="noindex, nofollow" />`

Y en `css/estilo.css` borrar el bloque `AVISO DE PREVIEW` entero (incluido el
`padding-bottom` del `body`, que está solo para que la barra no tape el pie).

Por último borrar este archivo. Commit + push y el sitio nuevo queda en
laliebrecine.com.
