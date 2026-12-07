# Caminando Naucalpan · V02

Reconstrucción visual a partir de las diez capturas de referencia del 7 de diciembre de 2026. Se reproduce la estructura y los textos visibles, no el código original de Work.

## Editar
- `index.html`: contenido y orden de las diez pantallas.
- `styles.css`: paleta, tipografías, composición y responsive.
- `app.js`: navegación, pantalla completa, índice, ventanas, datos ilustrativos y acuerdos locales.
- `content.js`: archivo legado de V01, ya no se utiliza.

## Activos pendientes
Las cuatro imágenes `*-preview.webp` son recortes provisionales de baja resolución de las capturas del usuario. Sustituir por fotografías y póster originales. No son fotografías completas ni un reel reproducible. El logo es una aproximación tipográfica. Anton y DM Sans se solicitan a Google Fonts, con fuentes de sistema como alternativa.
- `assets/video/torres-satelite.mp4`: incorporar el reel original.
- `assets/docs/trayectoria-y-familia.pdf`, `pozo-artesanos.pdf`, `patrimonio-naucalpan.pdf`: incorporar documentos originales.
- Completar pop-ups, guiones, fuentes exactas, datos de 28 días y tablero ampliado a partir de los materiales de Work.
- Las cifras, declaraciones y fechas electorales se transcribieron de las capturas y no fueron verificadas. No se debe interpretar el contenido de los pop-ups como documentación acreditada.
- El buscador es una demostración local, sin IA ni RAG.

## Pruebas y producción
Sitio estático, sin compilación. Descargar el ZIP desde GitHub y servir la carpeta (por ejemplo, `python -m http.server 8000`). Todas las rutas a recursos del proyecto son relativas. El repositorio y GitHub Pages son públicos; noindex no equivale a autenticación. No publicar en TOM hasta la aprobación del cliente y la revisión de accesos y fuentes. 
