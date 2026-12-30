#!/usr/bin/env python3
"""Regenera data/catalogo.json, data/catalogo.jsonl e docs/data.json a partir de catalogo.md."""
import json, re, pathlib, sys, unicodedata
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from pontuar import pontuar, carregar_metricas

ROOT = pathlib.Path(__file__).resolve().parent.parent

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:80]

def clean(s):
    s = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s)
    return s.replace('**', '').replace('`', '').strip()

def main():
    catalogo = (ROOT / 'catalogo.md').read_text(encoding='utf-8')
    items, categoria, cat_id = [], None, None
    for line in catalogo.splitlines():
        m = re.match(r'## (\d+)\.\s+(.*)', line)
        if m:
            cat_id, categoria = int(m.group(1)), m.group(2).strip()
            continue
        if line.startswith('## '):
            categoria = None
            continue
        if categoria and line.startswith('| ') and '---' not in line and 'Nome |' not in line:
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if len(cells) != 6:
                continue
            nome_cell, desc, aberto, licenca, integracao, sinal = cells
            link = re.search(r'\[([^\]]+)\]\((https?://[^)]+)\)', nome_cell)
            nome = clean(nome_cell)
            status = {'sim': 'sim', 'não': 'nao', 'nao': 'nao',
                      'parcial': 'parcial', 'verificar': 'verificar'}.get(aberto.lower(), aberto.lower())
            items.append({
                'id': slug(nome) or f'item-{len(items)+1}',
                'nome': nome,
                'url': link.group(2) if link else None,
                'categoria_id': cat_id,
                'categoria': categoria,
                'descricao': clean(desc),
                'codigo_aberto': status,
                'licenca_ou_condicoes': clean(licenca),
                'como_integrar': clean(integracao),
                'sinalizacao': clean(sinal),
                'rea': 'REA' in sinal,
            })
    seen = {}
    for it in items:
        base = it['id']; n = seen.get(base, 0); seen[base] = n + 1
        if n:
            it['id'] = f"{base}-{n+1}"
    metricas = carregar_metricas()
    items = [pontuar(it, metricas) for it in items]
    cats = sorted({it['categoria_id']: it['categoria'] for it in items}.items())
    playbooks = sorted(f.stem for f in (ROOT / 'playbooks').glob('*.md')) if (ROOT / 'playbooks').exists() else []
    data = {
        'versao_schema': 2,
        'playbooks': playbooks,
        'titulo': 'Biblioteca de recursos para projetos desenvolvidos por IA/agentes',
        'descricao': 'Acervo categorizado de skills, efeitos, assets, ferramentas e boas práticas para agentes consultarem antes de iniciar um projeto.',
        'total': len(items),
        'categorias': [{'id': k, 'nome': v} for k, v in cats],
        'itens': items,
    }
    payload = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    (ROOT / 'data/catalogo.json').write_text(payload, encoding='utf-8')
    (ROOT / 'docs/data.json').write_text(payload, encoding='utf-8')
    (ROOT / 'data/catalogo.jsonl').write_text(
        '\n'.join(json.dumps(it, ensure_ascii=False) for it in items) + '\n', encoding='utf-8')
    print(f'{len(items)} itens regenerados.')

if __name__ == '__main__':
    main()
