# Naucalpan · Estrategia digital | V01

Reconstrucción independiente del sitio anterior. Presentación estática de diez diapositivas, sin dependencias externas ni compilación.

## Abrir y editar
- Abrir `index.html` directamente o ejecutar `python -m http.server 8000` dentro de la carpeta.
- `content.js`: fuentes, métricas, FODA, competencia, entregables y rutas de archivos.
- `app.js`: estructura de pantallas, navegación e interacciones.
- `styles.css`: paleta, tipografía y layout.

## Material pendiente
- `assets/images/sergio.png`: retrato original con fondo transparente.
- `assets/images/tom-logo.svg`: logo oficial. El encabezado actual es un sustituto tipográfico; reemplazarlo en index.html con el SVG oficial.
- `assets/video/torres-satelite.mp4`: reel original.
- `assets/docs/`: PDF oficiales. Agregar en `content.js` sus rutas, extractos verificables y persona correspondiente (jr o sr).
- Matriz y cifras originales: agregar al índice de datos. El tablero y buscador son demostraciones locales; no hay API, IA ni RAG conectado.

## GitHub / IONOS
Crear un repositorio independiente privado para desarrollo. Subir el contenido de esta carpeta a la raíz del repo. GitHub Pages puede requerir un repo público o un plan/organización compatible con acceso privado: no publicar la estrategia sin validar el acceso previsto. La etiqueta noindex no es un mecanismo de seguridad.

Para IONOS, una vez autorizada la publicación, copiar estos archivos conservando la estructura a la carpeta del sitio destinada a Naucalpan. Todas las rutas del proyecto son relativas. No se requieren Node, PHP o base de datos. Si se necesita acceso restringido, configurar autenticación en el servidor antes de publicar.
