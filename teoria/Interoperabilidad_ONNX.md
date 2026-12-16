# Interoperabilidad de modelos y ONNX

ONNX (Open Neural Network Exchange) permite representar modelos mediante un grafo de operaciones, tensores y parámetros para facilitar su ejecución fuera del framework de entrenamiento. La conversión depende de la compatibilidad de operadores y versiones; no garantiza por sí sola mayor velocidad ni menor tamaño.

## Del entrenamiento a la inferencia

El flujo del ejemplo práctico es Keras → tf2onnx → archivo ONNX → ONNX Runtime → aplicación Streamlit. La exportación no requiere reentrenar. En NB07 se exporta la CNN original de NB04; los experimentos de cuantificación TFLite y poda son independientes.

## Contrato de inferencia

| Elemento | Clasificador de ejemplo |
|---|---|
| Entrada | RGB, 128 × 128, float32 |
| Forma | (N, 128, 128, 3), con N como tamaño de lote |
| Normalización | Dividir píxeles por 255 |
| Orden de clases | paper, rock, scissors |
| Salida | Tres puntuaciones softmax por imagen |

El contrato debe conservarse en la aplicación. Los nombres de entrada y salida se consultan en el modelo exportado. El opset define la versión de los operadores; NB07 solicita opset 13.

## Validación de la conversión

1. Comprobar estructura con `onnx.checker.check_model`.
2. Cargar el modelo con `onnxruntime.InferenceSession`.
3. Ejecutar Keras y ONNX sobre los mismos tensores preprocesados.
4. Comparar puntuaciones, clases y diferencias numéricas con tolerancias apropiadas; ampliar la comparación a datos de prueba representativos.
5. Medir tamaño y latencia en condiciones comparables, con calentamiento y repeticiones.

La validez estructural no demuestra equivalencia predictiva. La coincidencia de una sola imagen tampoco certifica generalización. La confianza softmax no equivale a certeza.

## Recursos prácticos

- [NB07: optimización, interoperabilidad y ONNX](../notebooks/NB07_Optimizacion_Interoperabilidad_ONNX.ipynb)
- [Integración de modelos con aplicaciones](Integracion_Aplicaciones.md)
- [Clasificador de imágenes](../proyectos/clasificador-imagenes/README.md)

Este documento sintetiza los conceptos y el contrato del NB07; no presenta resultados de nuevas pruebas.
