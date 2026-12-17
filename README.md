# FCC — Noticias y peleadores

Sitio de FCC: noticias, cartelera y ficha de cada peleador. Es un sitio estático, pensado para GitHub Pages.

## Publicarlo

1. Crea un repositorio en la cuenta de GitHub de Dipepino Producciones.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. A los pocos minutos queda publicado en `https://<usuario>.github.io/<repositorio>/`.

## Cómo publicar contenido

Todo el contenido vive en `data/`. No hay que tocar código.

### `data/evento.json`
Datos del próximo evento, redes y auspiciadores.

- `demo`: ponlo en `false` cuando cargues los datos reales. Eso quita el aviso amarillo de contenido de ejemplo.
- `streaming_url`: pega aquí el enlace de la página de acceso a la transmisión. Mientras esté vacío, no aparece el botón.
- `fecha_iso`: fecha y hora del evento. Mantén el formato `2026-12-20T13:00:00-03:00` (el `-03:00` es la hora de Chile).

### `data/peleadores.json`
Un bloque por peleador.

| Campo | Para qué sirve |
| --- | --- |
| `id` | Identificador único, sin espacios ni tildes. Es el que se usa en las noticias y en el enlace de la ficha. |
| `esquina` | `roja` o `azul`. Define el color del borde en la cartelera. |
| `combate` | Número de combate. Dos peleadores con el mismo número se enfrentan en la cartelera. |
| `foto` | Ruta de la foto, por ejemplo `img/peleadores/nombre.jpg`. Si queda vacío se muestran sus iniciales. |
| `activo` | Ponlo en `false` para que no aparezca en la cartelera, pero siga en la lista de peleadores. |

### `data/noticias.json`
Un bloque por noticia.

| Campo | Para qué sirve |
| --- | --- |
| `id` | Identificador único (`n005`, `n006`…). Se usa en el enlace de la noticia. |
| `etiqueta` | Categoría. Las etiquetas generan solas los filtros de la portada. |
| `cuerpo` | Texto completo. Separa los párrafos con una línea en blanco (`\n\n`). |
| `peleadores` | Lista de `id` de peleadores mencionados. La noticia aparece dentro de la ficha de cada uno. |
| `destacada` | `true` en la que quieras arriba en la portada. |

## Fotos

Guárdalas en `img/peleadores/` en JPG, idealmente cuadradas (800×800) y bajo 300 KB cada una, para que el sitio cargue rápido en datos móviles.

## Probarlo antes de subir

Abrir `index.html` con doble clic **no funciona**: el navegador bloquea la lectura de los archivos JSON. Levanta un servidor local en esta carpeta:

```
python3 -m http.server
```

y abre `http://localhost:8000`.

## Instalación en el celular

El sitio incluye `manifest.json`, así que una vez publicado en GitHub Pages se puede agregar a la pantalla de inicio desde el navegador y se abre como una app.
