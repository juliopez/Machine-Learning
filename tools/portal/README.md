# Interfaz del portal Machine Learning

La aplicación estática vive en `docs/`. GitHub Pages puede seguir sirviendo su carpeta actual sin configurar un nuevo proveedor. Se mantienen las entradas `index.html`, `recursos.html?seccion=…` y `simuladores.html`, así como las URLs originales del laboratorio y los otros tres simuladores. Las rutas de pantalla usan fragmentos y no requieren reglas del servidor.

## Vista y contenido
- Jerarquía de entrada: ruta de tres pasos, biblioteca de seis secciones y acceso destacado a ML Visual Lab.
- Catálogo buscable por palabras sin distinción de acentos, filtros por tema, contraste y apariencia ajustable. Se respeta la preferencia de movimiento reducido.
- El lector reutiliza Markdown de origen, preservando tablas, imágenes y código. Los documentos con delimitadores TeX estándar cargan KaTeX bajo demanda, con respaldo en texto si no está disponible.
- El lector PDF carga PDF.js bajo demanda desde una versión fijada en jsDelivr (Apache-2.0); el archivo original se puede abrir o descargar sin ese lector. No se añaden servicios de pago ni analítica. Colab es un enlace explícito y el código de los cuadernos no se cambia.
- Las licencias de los recursos originales permanecen intactas. Marked (MIT) se incluye con su aviso en `docs/portal/`.

## Mantenimiento
Para actualizar el índice o las lecturas a partir de los archivos existentes: `python3 tools/portal/build_content.py`. No reescribe originales ni renombra PDFs. Para una evaluación sin servidor: `python3 tools/portal/build_preview.py Vista-previa-Machine-Learning.html`. El archivo autónomo abre el catálogo y lecturas localmente; imágenes, PDF, simuladores y destinos externos conservan sus URLs públicas y necesitan conexión.

## Comprobación
Sirve `docs/` con `python3 -m http.server 8891 --bind 127.0.0.1 -d docs`. Con Playwright y Chromium disponibles, ejecuta `node tools/portal/test.cjs`. `ML_CHROME` selecciona el ejecutable; `ML_URL`, la raíz del sitio; `ML_SHOTS`, una carpeta existente de capturas. `ML_FIXTURE` opcional apunta a los dos módulos oficiales PDF.js 4.10.38 para reproducir las pruebas sin depender del CDN. El test intercepta recursos RAW cuando dispone del archivo original en el clon. Utiliza una ventana de escritorio, tablet y dos tamaños de teléfono; no sustituye pruebas en dispositivos físicos.
