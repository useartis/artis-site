"""Copia o build da home com caminhos relativos, para abrir numa subpasta. Uso: relativo.py origem destino"""
import pathlib, re, shutil, sys
o, d = map(pathlib.Path, sys.argv[1:3])
def troca(t):
    t = re.sub(r'(["\'`(]|, )/(_next/|fotos/|icone-aba)', r'\1./\2', t).replace('./_next/', './n/')
    return re.sub(r'(href(?:="|\\":\\"))/(termos|privacidade|fontes)(?=["\\])', r'\1./\2.html', t)
for f in o.rglob('*'):
    r = f.relative_to(o)
    if not f.is_file() or f.suffix == '.txt' or r.name in ('404.html', '_not-found.html') or r.name.startswith('_') and f.suffix == '.js': continue
    a = d / str(r).replace('_next/', 'n/', 1); a.parent.mkdir(parents=True, exist_ok=True)
    if f.suffix in ('.html', '.js'):
        t = troca(f.read_text())
        if r.name == 'index.html':
            t = t.replace('</title>', '</title><meta name="claude:search" content="Página inicial da Artis, sistema de avisos para escritório de contabilidade: cenas que se sobrepõem na rolagem, conversa animada, carteira de clientes, cobrança e rodapé. Versão de teste.">', 1)
        a.write_text(t)
    else: shutil.copyfile(f, a)
