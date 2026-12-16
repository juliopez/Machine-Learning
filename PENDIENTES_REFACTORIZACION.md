# Control temporal de refactorización

Este registro es de trabajo, no material docente. Consultarlo antes de cada intervención. No fusionar ni desplegar hasta resolver todos los puntos o documentar una excepción aprobada por Julio. Retirar este archivo del árbol publicado al cierre, conservando el historial Git.

## Avance confirmado
- [x] Etapa 1: inventario inicial.
- [x] Etapa 2: consolidación temática inicial de teoría.
- [x] Etapa 4: README permanente.
- [x] 5.1: auditoría de referencias académicas.
- [x] 5.2: depuración textual de 18 documentos y comparación exacta de líneas (153 pares); no se detectó duplicación extensa.
- [x] 5.3: comparación de 13 notebooks (78 pares), actualización de nueve principales, equivalencia estática de código salvo rutas Drive.

## Pendientes obligatorios
- [ ] Etapa 3 / 5.4: revisión y renombrado de PDF a cargo de Julio por instrucción expresa; mantener archivos y enlaces actuales. Excepción aprobada para continuar el resto de la depuración; no certificar contenido PDF.
- [ ] Revisar coherencia editorial y redundancia semántica de teoría, enlaces cruzados y posible ausencia de material específico de interoperabilidad/ONNX; comprobar contra originales antes de eliminar documentación.
- [ ] 5.3 / 5.6: renombrar CSV y diccionario de participación ciudadana con año en nombre, actualizar NB02, catálogo, índices y enlaces; preservar procedencia y fechas reales de los datos cuando sean necesarias.
- [ ] Verificar rutas Drive MachineLearning en NB03–NB08, instrucciones, comentarios, salidas y metadatos; comprobar continuidad de archivos entre notebooks. No alterar algoritmos; comparar código con main normalizando únicamente cambios autorizados de rutas.
- [ ] Resolver procedencia/licencia y pertinencia de los tres notebooks históricos y Churn_Modelling.csv; excluir del catálogo público si no se acredita permiso.
- [ ] 5.5: reformular proyecto integrador como proyecto práctico CNN/ONNX/Streamlit; retirar rúbricas, entregas, ponderaciones y evaluación académica sin eliminar evaluación técnica.
- [ ] 5.6: limpiar simuladores y datasets; retirar versiones y estados de construcción visibles del ML Visual Lab, conservar funciones; comprobar licencias de terceros.
- [ ] 5.7: rescatar actividad útil de ejercicios; retirar directorios documentacion y ejercicios redundantes y syllabus tras verificar equivalencia; retirar documentos temporales de migración/validación del árbol docente, preservando historial y licencias.
- [ ] Revisar nombres, textos, títulos, salidas de notebooks y PDFs para referencias académicas, años de edición, semanas, entregas y evaluaciones; conservar fechas científicas y procedencia cuando sean necesarias.
- [ ] Etapa 6: portal de seis categorías (Teoría, Presentaciones, Notebooks, Simuladores, Datasets, Proyectos); ML Visual Lab dentro de Simuladores; enlaces y descripciones visibles antes de abrir recursos. Actualizar catálogo y README de cada categoría.
- [ ] Etapa 7: comprobar enlaces locales, RAW, Colab, PDF, navegación móvil/escritorio y simuladores; verificar contrato ONNX y documentar pruebas de ejecución no realizadas; comprobar ausencia de enlaces a ramas temporales y archivos retirados.
- [ ] Etapa 7: revisión final de todos los pendientes, aprobación, integración en main, despliegue Pages y comprobación pública. No desplegar antes.

## Regla de continuidad
Actualizar este registro después de cada bloque con evidencia de commits y limitaciones. Una auditoría no equivale a una corrección ni una prueba estática a una ejecución. No marcar pendientes como completos sin evidencia.

## Incidencia de revisión PDF
- 5.4 sigue abierta: descarga directa de Semana_01.pdf desde raw.githubusercontent.com falló por resolución DNS en el entorno de ejecución. No se inspeccionó ni modificó ningún PDF. Alternativa: proporcionar ZIP de presentaciones o extracción local verificable. Se permite avanzar en tareas independientes sin cerrar 5.4.
- Revisión inicial del README de proyectos/clasificador-imagenes: ya describe una aplicación técnica, sin rúbricas ni año académico; falta revisar los demás recursos relacionados antes de cerrar 5.5.

- 5.5: revisados app.py, model_contract.json y README del clasificador; sin instrucciones académicas en estos archivos. Reformulada teoría/Validacion_Soluciones.md como guía técnica (commit 9af3c3a8eeb0a809347a0a2433402bfbeb0ae9ee). Pendiente revisión transversal de referencias en otros documentos y PDFs; no se ejecutó inferencia.

## Avance 5.6
- Dataset ciudadano y diccionario: creadas rutas sin año, CSV con blob Git idéntico, diccionario solo con título actualizado. Actualizados NB02, datasets/README.md, docs/catalogo.json y docs/recursos.html (último commit 6e821a56a157f0c033c0e85982e81d42de0800e6). Pendiente búsqueda global de referencias y eliminación de originales con año en 5.7; no marcar renombrado completo hasta entonces.
- Simuladores: retirado año visible de CNN y redes neuronales en originales y copias web, y etiquetas v1.9 de ML Visual Lab. Scripts idénticos antes/después (último commit f88805b53bbf0bd72bb8bc7ea51a7f114673503c). Pendiente retirar vistas de inventario/validación de la navegación docente sin romper JS, comprobar otras referencias y licencias, y pruebas de navegador.

## Avance 5.7
- Actividad Tarea_01 integrada en datasets/README.md, sin límite temporal y con enlace al CSV correcto (commit c85ae1b174ff8261111594bc5f5764d625adac46). El directorio ejercicios queda candidato a eliminación tras retirar enlaces del portal.
- Syllabus original inspeccionado: planificación, ponderaciones, entregas y requisitos académicos; sustituido conceptualmente por README permanente. Retirada física pendiente de verificar cobertura técnica y enlaces, especialmente ONNX y documentación original. No se han eliminado archivos en este bloque.

- 5.7: eliminados ejercicios/Tarea_01.md y ejercicios/README.md tras rescatar actividad; retiradas categorías documentación y ejercicios de docs/recursos.html y portada, ML Visual Lab deja de ser categoría independiente y Proyectos reemplaza Proyecto integrador (commit final 09a0c61d12aaa8aeef823861a7cb986bc288f982). Pendiente auditoría global de enlaces. Se comprobó que Semana_15 original y Optimizacion_Modelos tienen mismos encabezados técnicos; ONNX no tiene capítulo específico allí. No eliminar documentación hasta comprobar cobertura y equivalencia restante.

- 5.7: comparadas las 18 sesiones originales con 17 destinos temáticos mediante diferencias de líneas mayores a 65 caracteres; ejemplos revisados muestran principalmente cambios académicos y editoriales, no certificación exhaustiva de equivalencia. Creado Interoperabilidad_ONNX.md basado en NB07 y contrato del clasificador, incorporado a índice y catálogo (7c18a7a58e94ecce03195915d482ef7e556ce90b). Pendiente comprobar diferencias completas y enlaces antes de eliminar documentacion. Sin despliegue.

## Avance etapa 6
- Portal recursos.html conectado a catalogo.json con títulos, descripciones y enlaces; portada corregida para proyectos; simuladores muestran descripciones específicas (commits 719fb264984667f817c1c4c6f3d8e01733983eae, f0ff8303ee653278a424743efc13797fbfead54b, 973e0738325816acbe853976d95086838be43c7b). Catálogo: 59 entradas en seis categorías; complementarios no visibles. Pendiente verificar duplicación de datasets, descripciones PDF, índices, enlaces, JavaScript y navegador. URLs main conservadas para futuro despliegue; no prueban contenido de rama. Etapa 5.7 sigue abierta; no se eliminó documentación en este bloque.

- Etapa 6: actualizados índices teoría, presentaciones, simuladores y datasets; notebooks ya tenía descripciones y Colab. Verificados cinco datasets distintos en catálogo. Corregidos enlaces de directorios de imágenes para usar GitHub tree (commit b80e67b5d57c2abd55b8ba55c808141a4ba274e1). Presentaciones siguen con títulos derivados del índice original, no del PDF; pendiente revisión real, nombres y descripciones específicas. No se realizaron pruebas de navegador ni despliegue.

## Auditoría inicial etapa 7
- Catálogo: 59 entradas, seis categorías, cero rutas duplicadas por categoría. Verificada existencia de 19 documentos teóricos, 10 notebooks (JSON con cells), cuatro HTML de simuladores, README del proyecto, cinco diccionarios/guías de datos y tres CSV catalogados. No equivale a prueba HTTP ni ejecución. Pendientes PDF, archivos internos de datasets de imágenes, auditoría global de enlaces, navegador, limpieza física y demás condiciones anteriores. Sin despliegue.

- Etapa 7: auditadas fuentes de celdas de los diez notebooks con patrón de referencias académicas; dos encabezados residuales en NB08 corregidos junto con lenguaje de evidencia académica. Celdas de código completas idénticas antes/después de esta intervención. Pendiente auditoría de salidas/metadatos y rutas, PDF y navegador.

- Etapa 7: segunda depuración editorial de teoría: preguntas para discusión en clase pasan a reflexión y análisis; referencias a proyectos académicos pasan a prototipos o ejemplos experimentales. Se conservan preguntas y contenido técnico. Pendiente revisión de salidas/metadatos de notebooks, enlaces globales y PDF; sin despliegue.

- Etapa 7: revisadas salidas y metadatos de diez notebooks mediante patrones MachineLearning2026, proyecto integrador, semestre, asignatura, rúbrica, 2027, Semana N y nombre antiguo CSV; cero coincidencias. Rutas Drive coherentes estáticamente: NB05/NB06 dataset, NB07 crea o recupera modelo Keras (NB04 no guarda directamente), exporta ONNX y JSON en implementacion; NB08 consume esos tres archivos. No se ejecutaron notebooks ni se verificaron archivos Drive reales. Pendiente comparación final de código contra main y auditoría global de enlaces. Sin despliegue.

- Limpieza física: búsqueda de rutas antiguas en 39 archivos principales (19 teoría, 10 notebooks, 10 índices/portal/proyecto), sin coincidencias del patrón. Eliminados CSV y diccionario con sufijo 2026 tras cotejo de identidad CSV y equivalencia textual normalizada del diccionario. LICENCIAS.md enlaza procedencia al commit histórico 49ce460d334e56bb55996b3507f8149661da8613; registros temporales se retiran solo si blob histórico coincide. Pendiente equivalencia exhaustiva de documentación original, PDF y pruebas. Sin despliegue.

- Limpieza física documentación: revisadas todas las líneas no coincidentes de 18 originales frente a 17 destinos, incluidas transiciones, cambios académicos, numeración y reformulación de validación técnica; Semana 14/15 comparten contenido técnico, syllabus y README-curso idénticos por blob. Retirados 18 documentos semanales y tres índices/planificaciones (21 archivos), conservados en historial. Último commit de eliminación indicado en historial. Pendiente comprobar árbol y enlaces restantes, PDF, licencias y pruebas. Comparación textual no certifica equivalencia semántica absoluta. Sin despliegue.

- Julio asume edición de presentaciones PDF; no modificar binarios ni nombres actuales. ML Visual Lab: retirado enlace Documentación y vista de navegación; secciones de trazabilidad y validación conservadas ocultas para evitar romper referencias JS. Pendiente prueba de navegador. Sin despliegue.

- Recursos históricos: revisados tres notebooks complementarios sin atribución/licencia explícita en celdas Markdown y CSV Churn sin procedencia acreditada. Retirados cuatro archivos del árbol de trabajo y sección notebooksComplementarios del catálogo; se conservan originales e historial Git. No se afirma infracción ni se concede licencia. Diez notebooks principales intactos. Sin despliegue.

- Regresión final: 161 celdas de código de diez notebooks comparadas contra main, igualdad tras normalizar exclusivamente MachineLearning2026 y sufijo del CSV de participación. Cuatro páginas principales sin enlaces a ramas temporales; portada con seis categorías y simuladores con cuatro destinos. Corregido retorno ML Visual Lab a simuladores.html. No equivale a prueba de navegador ni ejecución. Sin despliegue.

- Auditoría portal: verificados favicon y CSS de ML Visual Lab, contrato ONNX y orden de clases coincidente (paper, rock, scissors; RGB 128x128 float32 /255). Corregido acceso directo a simuladores desde catálogo y pie duplicado. Intento real de clonar rama en entorno de ejecución falló: Could not resolve host github.com. No se realizaron pruebas de navegador ni HTTP. Pendiente verificar recursos restantes y prueba funcional por entorno con acceso. Sin despliegue.

- Corregido enlace obsoleto ../../03_Notebooks/ en guía dataset CNN a ../../notebooks/. Revisadas rutas del catálogo de simuladores y dependencias HTML principales. El laboratorio aislado disponible no tiene red ni archivos anfitrión, por lo que no resuelve pruebas HTTP. Sin despliegue.
