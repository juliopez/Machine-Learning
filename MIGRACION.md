# Consolidación de Machine Learning — diciembre 2026

## Alcance

Fuentes: `juliopez/Taller-Fundamentos-Data-Science-Python/Machine_Learning_2026`, `docs/ml-visual-lab`, `juliopez/DeepLearning` y `juliopez/ml-image-classifier`.

Se consolidan los recursos docentes en este repositorio sin modificar las fuentes. Se preserva el taller original y su DOI. No archivar los repositorios anteriores ni cambiar enlaces públicos antes de verificar notebooks, simuladores, datasets, Streamlit y GitHub Pages.

## Estructura de destino

- `documentacion/`: programación y planificación de las 18 semanas.
- `presentaciones/`: PDF docentes.
- `datasets/`: archivos y diccionarios de datos.
- `notebooks/`: NB00–NB08 y laboratorios históricos de Deep Learning.
- `teoria/`: materiales de apoyo.
- `ejercicios/`: actividades.
- `simuladores/`: recursos interactivos autónomos.
- `proyectos/clasificador-imagenes/`: aplicación Streamlit + ONNX.
- `docs/ml-visual-lab/`: portal de ML Visual Lab.

## Reglas de migración

1. Conservar los archivos originales, incluidos binarios, sin modificar su contenido durante la copia inicial.
2. Recalcular y revisar rutas relativas, enlaces de Google Colab, datos RAW y GitHub Pages en una etapa posterior.
3. Mantener el estado de validación del laboratorio visual: la v2.0 no está certificada.
4. Evitar transferir licencias contradictorias sin resolver su aplicación a código y material didáctico.
5. Verificar conteo e identidad de blobs y realizar pruebas funcionales antes de fusionar esta rama a `main`.
6. Preservar referencias a las fuentes y la atribución de cada material.

**Estado:** migración en preparación; rama de trabajo separada de `main`.


## Lote de copia verificada · 16 de diciembre de 2026

- 119 archivos incorporados y 31 ya presentes e idénticos. Los blobs, modos y referencias de procedencia constan en [el inventario](MIGRACION_INVENTARIO.tsv).
- ML Visual Lab se copia desde la versión estable de `main` del taller; la v2.0 sigue en su rama de desarrollo y no se certifica ni traslada en este lote.
- Se verificaron encabezados de PDF, JSON de notebooks y CRC de ZIP en los archivos nuevos. ONNX se cotejó byte a byte; no se ejecutó aquí.
- Fuente fijada: [Taller-Fundamentos-Data-Science-Python en 8431e494](https://github.com/juliopez/Taller-Fundamentos-Data-Science-Python/tree/8431e494511e752b97ba761bf5ceb48e76a2dcef).
- Fuente fijada: [DeepLearning en 7980c46b](https://github.com/juliopez/DeepLearning/tree/7980c46bed08ee331d9e18f6ae29d5094ec162c2).
- Fuente fijada: [ml-image-classifier en c7b73b9d](https://github.com/juliopez/ml-image-classifier/tree/c7b73b9d7b5ae55a161ca5dbfc26c754a27c9ad3).
- Se conserva `documentacion/SYLLABUS_2026.md`, que ya tiene una adaptación propia en la rama de destino.
- Se omite `docs/ml-visual-lab/NB_Transcripcion_Video.ipynb`. Notebook auxiliar fuera de la copia; no trasladar enlaces a la fuente de transcripción.
- Pendientes antes de fusionar: corregir y probar enlaces, ejecutar notebooks y Streamlit cuando corresponda, verificar Pages, y resolver la licencia aplicable por recurso. No se alteran las fuentes ni se archiva ningún repositorio.
