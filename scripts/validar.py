#!/usr/bin/env python3
"""Valida o catálogo e os índices derivados. Sai != 0 se algo estiver errado.

Uso: python3 scripts/validar.py
Checa: schema, ids únicos, campos obrigatórios, score/faixa coerentes,
tags dentro do vocabulário, índices derivados em sincronia com o catálogo
e ausência de padrões de segredo nos arquivos de dados.
"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from tags import VOCABULARIO

ROOT = pathlib.Path(__file__).resolve().parent.parent
erros = []

def checa(cond, msg):
    if not cond:
        erros.append(msg)

data = json.loads((ROOT / 'data/catalogo.json').read_text(encoding='utf-8'))
itens = data['itens']
checa(data['total'] == len(itens), 'total diverge da lista de itens')
ids = [i['id'] for i in itens]
checa(len(ids) == len(set(ids)), 'ids duplicados')
faixas = [(85, 'destaque'), (65, 'sólido'), (45, 'nicho'), (0, 'experimental')]
for it in itens:
    for campo in ('nome', 'categoria_id', 'descricao', 'licenca_ou_condicoes',
                  'como_integrar', 'sinalizacao', 'score', 'faixa', 'tags', 'autor'):
        checa(campo in it, f"{it['id']}: falta campo {campo}")
    checa(0 <= it['score'] <= 100, f"{it['id']}: score fora de 0–100")
    esperada = next(f for minimo, f in faixas if it['score'] >= minimo)
    checa(it['faixa'] == esperada, f"{it['id']}: faixa {it['faixa']} != {esperada}")
    fora = set(it['tags']) - set(VOCABULARIO)
    checa(not fora, f"{it['id']}: tags fora do vocabulário {fora}")

def le(p):
    return json.loads((ROOT / p).read_text(encoding='utf-8'))

stats = le('data/stats.json')
checa(stats['total'] == len(itens), 'stats.json: total divergente')
tags_idx = le('data/tags.json')
for tag, info in tags_idx.items():
    checa(info['count'] == len(info['ids']), f'tags.json: count de {tag} divergente')
    checa(all(tag in next(i for i in itens if i['id'] == x)['tags'] for x in info['ids']),
          f'tags.json: ids de {tag} não têm a tag')
autores = le('data/autores.json')
checa(sum(v['count'] for v in autores.values()) ==
      sum(1 for i in itens if i['autor']), 'autores.json: soma divergente')
for cat in data['categorias']:
    parcial = le(f"data/por-categoria/{cat['id']}.json")
    checa(all(i['categoria_id'] == cat['id'] for i in parcial['itens']),
          f"por-categoria/{cat['id']}.json: item de outra categoria")
busca = le('data/busca.json')
checa(busca['total'] == len(itens), 'busca.json: total divergente')
checa([b['id'] for b in busca['itens']] and
      {b['id'] for b in busca['itens']} == set(ids),
      'busca.json: ids divergem do catálogo')
por_id = {i['id']: i for i in itens}
for b in busca['itens']:
    it = por_id[b['id']]
    checa(all(b[k] == it[k] for k in
              ('nome', 'categoria_id', 'tags', 'score', 'faixa', 'sinalizacao')),
          f"busca.json: {b['id']} diverge do catálogo")
scores = [b['score'] for b in busca['itens']]
checa(scores == sorted(scores, reverse=True), 'busca.json: fora de ordem de score')

# API estática: por-tag, destaques e índice api.json em sincronia.
for tag in tags_idx:
    parcial = le(f'data/por-tag/{tag}.json')
    esperados = {i['id'] for i in itens if tag in i['tags']}
    checa(parcial['tag'] == tag and parcial['total'] == len(esperados)
          and {x['id'] for x in parcial['itens']} == esperados,
          f'por-tag/{tag}.json: diverge do catálogo')
    escores = [x['score'] for x in parcial['itens']]
    checa(escores == sorted(escores, reverse=True), f'por-tag/{tag}.json: fora de ordem')
    for x in parcial['itens']:
        checa(all(x[k] == por_id[x['id']][k] for k in
                  ('nome', 'url', 'score', 'faixa', 'sinalizacao', 'licenca_ou_condicoes')),
              f"por-tag/{tag}.json: {x['id']} diverge do catálogo")
destaques = le('data/destaques.json')
esperados = {i['id'] for i in itens if i['faixa'] == 'destaque'}
checa(destaques['total'] == len(esperados)
      and {x['id'] for x in destaques['itens']} == esperados,
      'destaques.json: diverge do catálogo')
escores = [x['score'] for x in destaques['itens']]
checa(escores == sorted(escores, reverse=True), 'destaques.json: fora de ordem')
api = le('data/api.json')
checa(api['total'] == len(itens), 'api.json: total divergente')
checa(set(api['tags']) == set(tags_idx), 'api.json: tags divergem')
checa({c['id'] for c in api['categorias']} == {c['id'] for c in data['categorias']},
      'api.json: categorias divergem')

segredo = re.compile(r'(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN)')
for p in (ROOT / 'data').rglob('*.json*'):
    checa(not segredo.search(p.read_text(encoding='utf-8')), f'{p.name}: padrão de segredo')

if erros:
    print('INVÁLIDO:'); [print(' -', e) for e in erros]; sys.exit(1)
print(f'OK: {len(itens)} itens, {len(tags_idx)} tags, {len(autores)} autores, índices em sincronia.')
