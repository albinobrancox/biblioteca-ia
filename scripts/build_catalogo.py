#!/usr/bin/env python3
"""Regenera data/catalogo.json, data/catalogo.jsonl e docs/data.json a partir de catalogo.md."""
import json, re, pathlib, sys, unicodedata
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from pontuar import pontuar, carregar_metricas
from tags import tags_de, autor_de
import collections, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:80]

def clean(s):
    s = re.sub(r'\[(.+)\]\([^)]+\)', r'\1', s)  # nome pode ter [dev] dentro do link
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
            link = re.search(r'\[(.+)\]\((https?://[^)]+)\)', nome_cell)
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
    hoje = datetime.date.today().isoformat()
    for it in items:
        it['tags'] = tags_de(it)
        it['autor'] = autor_de(it)
        it['verificado_em'] = hoje
    cats = sorted({it['categoria_id']: it['categoria'] for it in items}.items())
    playbooks = sorted(f.stem for f in (ROOT / 'playbooks').glob('*.md')) if (ROOT / 'playbooks').exists() else []
    data = {
        'versao_schema': 3,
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
    # Índices derivados para leitura parcial por agentes (não editar à mão).
    def grava(rel, obj):
        destino = ROOT / rel
        destino.parent.mkdir(parents=True, exist_ok=True)
        destino.write_text(json.dumps(obj, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    grava('data/stats.json', {
        'total': len(items), 'gerado_em': hoje,
        'por_categoria': {str(k): v for k, v in sorted(collections.Counter(i['categoria_id'] for i in items).items())},
        'por_faixa': dict(collections.Counter(i['faixa'] for i in items)),
        'codigo_aberto': sum(1 for i in items if '✅' in i['sinalizacao'] and not i['rea']),
        'rea': sum(1 for i in items if i['rea']),
        'verificar': sum(1 for i in items if '✅' not in i['sinalizacao'] and not i['rea']),
        'com_metricas_github': sum(1 for i in items if i.get('estrelas') is not None),
    })
    grava('data/taxonomia.json', {
        str(cid): {'nome': nome, 'total': sum(1 for i in items if i['categoria_id'] == cid),
                   'tags': dict(collections.Counter(t for i in items if i['categoria_id'] == cid for t in i['tags']).most_common())}
        for cid, nome in cats})
    tags_idx = {}
    for it in items:
        for t in it['tags']:
            tags_idx.setdefault(t, []).append(it['id'])
    grava('data/tags.json', {t: {'count': len(v), 'ids': v} for t, v in
                             sorted(tags_idx.items(), key=lambda kv: -len(kv[1]))})
    autores = {}
    for it in items:
        if it['autor']:
            autores.setdefault(it['autor'], []).append(it['id'])
    grava('data/autores.json', {a: {'count': len(v), 'ids': v} for a, v in sorted(autores.items())})
    for cid, nome in cats:
        grava(f'data/por-categoria/{cid}.json',
              {'categoria_id': cid, 'categoria': nome,
               'itens': [i for i in items if i['categoria_id'] == cid]})
    # Índice leve p/ agentes com pouco contexto: varrer tudo e escolher ids,
    # depois detalhar só os escolhidos (MCP detalhar_recurso ou catalogo.jsonl).
    campos_busca = ['id', 'nome', 'categoria_id', 'tags', 'score', 'faixa', 'sinalizacao']
    busca = {'total': len(items), 'gerado_em': hoje, 'campos': campos_busca,
             'itens': [{k: i[k] for k in campos_busca}
                       for i in sorted(items, key=lambda i: -(i.get('score') or 0))]}
    (ROOT / 'data/busca.json').write_text(
        json.dumps(busca, ensure_ascii=False, separators=(',', ':')) + '\n',
        encoding='utf-8')
    # API estática (GitHub Pages/raw): consulta parcial sem baixar o catálogo.
    # Resumo rico: tudo para decidir, sem score_detalhe/métricas brutas.
    campos_resumo = ['id', 'nome', 'url', 'categoria_id', 'categoria', 'descricao',
                     'codigo_aberto', 'licenca_ou_condicoes', 'como_integrar',
                     'sinalizacao', 'rea', 'score', 'faixa', 'tags', 'autor']
    def resumo(i):
        return {k: i[k] for k in campos_resumo}
    ordenados = sorted(items, key=lambda i: -(i.get('score') or 0))
    for tag in sorted(tags_idx):
        da_tag = [resumo(i) for i in ordenados if tag in i['tags']]
        grava(f'data/por-tag/{tag}.json',
              {'tag': tag, 'total': len(da_tag), 'gerado_em': hoje, 'itens': da_tag})
    destaques = [resumo(i) for i in ordenados if i['faixa'] == 'destaque']
    grava('data/destaques.json',
          {'total': len(destaques), 'gerado_em': hoje, 'itens': destaques})
    base = 'https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/'
    grava('data/api.json', {
        'nome': 'Biblioteca IA — API estática',
        'versao': 1, 'gerado_em': hoje, 'total': len(items),
        'documentacao': base + 'API.md',
        'endpoints': {
            'stats': base + 'data/stats.json',
            'busca': base + 'data/busca.json',
            'destaques': base + 'data/destaques.json',
            'por_categoria': base + 'data/por-categoria/{categoria_id}.json',
            'por_tag': base + 'data/por-tag/{tag}.json',
            'tags': base + 'data/tags.json',
            'taxonomia': base + 'data/taxonomia.json',
            'autores': base + 'data/autores.json',
            'catalogo': base + 'data/catalogo.json',
            'catalogo_jsonl': base + 'data/catalogo.jsonl',
        },
        'api_worker': 'https://biblioteca-ia.albinobrancox.workers.dev',
        'categorias': [{'id': k, 'nome': v} for k, v in cats],
        'tags': sorted(tags_idx),
    })
    print(f'{len(items)} itens regenerados + índices derivados + API estática.')

if __name__ == '__main__':
    main()
