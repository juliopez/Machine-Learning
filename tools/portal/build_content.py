"""Regenera los datos de presentación sin tocar el catálogo ni los documentos."""
from pathlib import Path
import base64,gzip,json
root = Path(__file__).resolve().parents[2]
catalog = json.loads((root/'docs/catalogo.json').read_text(encoding='utf-8'))
titles = {
    'presentaciones/Semana_13b.pdf':('Transfer Learning y Fine-Tuning · Estrategias modulares','Guía visual sobre cómo reutilizar redes y adaptar sus capas a nuevas tareas.'),
    'presentaciones/Semana_15b.pdf':('Optimización, interoperabilidad y ONNX · Guía práctica','Medición, cuantificación, poda y exportación de modelos hasta su despliegue.'),
}
for items in catalog.values():
    for item in items:
        path = item['path']
        if path in titles:
            item['title'], item['description'] = titles[path]
        else:
            item.pop('basis', None)
        for key in ('path','documentation'):
            if key not in item:
                continue
            relative = (root/'docs' if path.endswith('.html') else root)/item[key]
            assert relative.exists(), relative
documents={}
for directory in ('teoria','datasets','proyectos','notebooks','simuladores','presentaciones'):
    for p in sorted((root/directory).rglob('*.md')):
        documents[p.relative_to(root).as_posix()]=p.read_text(encoding='utf-8')
def json_text(x):
    return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace(chr(0x2028),'\\u2028').replace(chr(0x2029),'\\u2029')
(root/'docs/portal/content.js').write_text('window.ML_CONTENT='+json_text({'catalog':catalog})+';\n',encoding='utf-8')
packed=base64.b64encode(gzip.compress(json_text(documents).encode('utf-8'),mtime=0)).decode()
(root/'docs/portal/lecturas.js').write_text('window.ML_PACKED='+json.dumps(packed)+';\n',encoding='utf-8')
print(sum(map(len,catalog.values())), 'recursos;', len(documents), 'documentos')
