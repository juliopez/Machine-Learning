"""Empaqueta la interfaz en un HTML que abre sin instalar ni iniciar un servidor."""
from pathlib import Path
import re,sys
docs=Path(__file__).resolve().parents[2]/'docs'
html=(docs/'index.html').read_text()
html=re.sub(r'<link rel="icon"[^>]+>','',html)
html=html.replace('<link rel="stylesheet" href="portal/portal.css">','<style>'+(docs/'portal/portal.css').read_text()+'</style>')
for script,names in [('marked.min.js',['marked.min.js']),('content.js',['content.js','lecturas.js']),('portal.js',['portal.js'])]:
    body='\n'.join((docs/'portal'/n).read_text() for n in names)
    if script=='content.js':
        body+='\n'+'\n'.join(p.read_text() for p in sorted((docs/'portal/pdf').glob('*.js')))
    body=re.sub(r'</script',r'<\\/script',body,flags=re.I)
    html=html.replace(f'<script src="portal/{script}" defer></script>','<script>'+body+'</script>')
html=html+'\n<!-- PDF.js 4.10.38, Apache-2.0\n'+(docs/'portal/pdf/LICENSE').read_text().replace('--','—')+'\n-->\n'
Path(sys.argv[1]).write_text(html,encoding='utf-8')
