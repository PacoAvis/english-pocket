# English Pocket 3.1

Aplicación gratuita y autónoma. No usa cuentas, publicidad, servidores de datos ni bibliotecas externas. Incluye las 42 tarjetas originales y botones para añadir las colecciones originales de 100 y 80 tarjetas.

## Publicar en GitHub Pages

1. Antes de migrar, exporta una copia JSON desde Ajustes en tu aplicación antigua.
2. Crea un repositorio público `english-pocket` en https://github.com/new (o reutiliza el que ya tengas). No subas tus copias personales.
3. Descomprime el ZIP. Sube **el contenido** de la carpeta a la raíz del repositorio (no la carpeta contenedora ni el ZIP). Conserva los nombres de los archivos y confirma los cambios en `main`. El archivo `.nojekyll` es opcional; si no aparece al seleccionar archivos, puedes crearlo vacío desde GitHub.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root) → Save.
5. Cuando GitHub indique que está publicado, abre la URL HTTPS que muestre Settings → Pages, normalmente `https://TU-USUARIO.github.io/english-pocket/`.

## Instalar

- iPhone: abre la URL en Safari → Compartir → Añadir a pantalla de inicio → activa Abrir como app web si aparece → Añadir. Abre desde el icono con Internet y comprueba en Ajustes que dice «Modo sin conexión preparado». Prueba en modo avión antes de viajar.
- Mac: Safari → Archivo → Añadir al Dock (macOS Sonoma 14 o posterior). Abre desde el Dock con Internet y comprueba la misma indicación. Chrome/Edge también pueden ofrecer instalación.
- No abras `index.html` directamente para instalar la PWA: requiere HTTPS o localhost. Para probar en Mac con Python instalado: `python3 -m http.server 8000` desde la carpeta, y abre `http://localhost:8000/`.

## Migrar tarjetas y progreso

En la app anterior: Ajustes → Exportar copia JSON. Guarda el archivo en Descargas o iCloud Drive. En cada app instalada: Ajustes → Restaurar copia JSON → selecciona la copia. Esto sustituye los datos de esa instalación. Para incorporar las colecciones sin borrar progreso usa los botones incluidos o Añadir tarjetas de un JSON. Las tarjetas con IDs existentes no se añaden otra vez. Colecciones incluidas: 42 + 100 + 80 = 222 si no se han borrado tarjetas. Los archivos de ejemplo mantienen el formato de copia versión 1. No restaures un archivo de colección encima de tus datos si solo quieres añadirlo.

## Límites

- Almacenamiento local por navegador/origen/app. No hay sincronización automática ni copia en servidor. Exporta regularmente; borrar datos del sitio o una eventual limpieza del sistema puede eliminar datos y caché. Si la caché desaparece, necesitarás conexión para cargar otra vez. No se garantiza el audio sin conexión: depende de las voces disponibles del sistema.
- GitHub Pages publica código y colecciones incluidas, no el historial local; no subas copias privadas. Conserva el mismo dominio y ruta al actualizar. Cambia VERSION en sw.js en cada nueva publicación de recursos para renovar la caché.
- Repetición espaciada original de English Pocket (algoritmo propio, no Anki/FSRS). Niveles orientativos.

## Referencias oficiales

- https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios
- https://support.apple.com/es-es/104996

## Actualizar desde 3.0: audio de ejemplos

1. Exporta una copia de seguridad antes de actualizar.
2. En el repositorio existente, reemplaza `index.html`, `sw.js` y `manifest.webmanifest` en la misma ruta. No cambies la dirección de la aplicación.
3. Tras publicarse, abre la aplicación con Internet. Cierra y vuelve a abrir si aparece la versión anterior; comprueba el número 3.1. No borres los datos del sitio.
4. Gira una tarjeta con un ejemplo y pulsa «Escuchar frase». Se lee la primera línea inglesa, no la traducción. Para nuevas tarjetas, escribe la frase en inglés en la primera línea del campo Ejemplo y su traducción en la segunda. Las notas que empiecen por `Nota:` no tienen botón de frase. Las notas conocidas de las colecciones originales se excluyen; si una nota antigua personalizada aparece como frase, edítala con ese prefijo.

La versión de datos sigue siendo 1 y la clave de almacenamiento local no cambia. No es necesario volver a importar las colecciones. Audio mediante síntesis de voz del navegador; la disponibilidad sin conexión depende de las voces instaladas.
