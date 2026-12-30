#!/usr/bin/env python3
"""Servidor MCP (stdio, JSON-RPC) da Biblioteca IA. Só biblioteca padrão.

Uso: python3 mcp/biblioteca_mcp.py
Ferramentas: buscar_recursos, recomendar, listar_playbooks.
recomendar aplica a regra anti-monocultura: maior nota + alternativa de
categoria/estilo diferente + curinga de nicho.
"""
import json, pathlib, random, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

def carregar():
    return json.loads((ROOT / 'data' / 'catalogo.json').read_text(encoding='utf-8'))

def resumo(it):
    return {k: it.get(k) for k in
            ('nome', 'url', 'categoria', 'descricao', 'licenca_ou_condicoes',
             'como_integrar', 'sinalizacao', 'score', 'faixa', 'estrelas', 'tags', 'autor')}

def buscar(termo='', categoria=None, licenca=None, limite=10, tag=None):
    itens = carregar()['itens']
    termos = termo.lower().split()
    def ok(it):
        texto = (it['nome'] + ' ' + it['descricao'] + ' ' + it['categoria'] + ' ' + ' '.join(it.get('tags') or [])).lower()
        if termos and not all(t in texto for t in termos):
            return False
        if categoria and categoria.lower() not in it['categoria'].lower() \
                and str(categoria) != str(it['categoria_id']):
            return False
        if tag and tag.lower() not in (it.get('tags') or []):
            return False
        if licenca and licenca.lower() not in it['licenca_ou_condicoes'].lower() \
                and licenca.lower() != it['codigo_aberto']:
            return False
        return True
    achados = sorted((it for it in itens if ok(it)),
                     key=lambda it: -(it.get('score') or 0))
    return [resumo(it) for it in achados[:int(limite)]]

def recomendar(objetivo):
    candidatos = buscar(objetivo, limite=60) or buscar('', limite=60)
    if not candidatos:
        return {}
    top = candidatos[0]
    alternativa = next((c for c in candidatos[1:]
                        if c['categoria'] != top['categoria']), None) \
        or (candidatos[1] if len(candidatos) > 1 else None)
    nichos = [c for c in candidatos if c.get('faixa') in ('nicho', 'experimental')
              and c['nome'] not in (top['nome'], (alternativa or {}).get('nome'))]
    curinga = random.choice(nichos) if nichos else None
    return {'maior_nota': top, 'alternativa_estilo_diferente': alternativa,
            'curinga_nicho': curinga,
            'regra': 'Não repita sempre os mesmos itens entre projetos; varie a direção.'}

def playbooks():
    pasta = ROOT / 'playbooks'
    return [{'nome': f.stem,
             'titulo': f.read_text(encoding='utf-8').splitlines()[0].lstrip('# '),
             'url': 'https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/playbooks/' + f.name}
            for f in sorted(pasta.glob('*.md'))]

FERRAMENTAS = [
    {'name': 'buscar_recursos', 'description': 'Busca recursos do acervo por termo, categoria, licença e tag (vocabulário em data/tags.json).',
     'inputSchema': {'type': 'object', 'properties': {
         'termo': {'type': 'string'}, 'categoria': {'type': 'string'},
         'licenca': {'type': 'string'}, 'tag': {'type': 'string'}, 'limite': {'type': 'integer'}}}},
    {'name': 'recomendar', 'description': 'Recomenda para um objetivo: maior nota + alternativa de estilo diferente + curinga de nicho.',
     'inputSchema': {'type': 'object', 'properties': {'objetivo': {'type': 'string'}},
                     'required': ['objetivo']}},
    {'name': 'listar_playbooks', 'description': 'Lista os playbooks por resultado.',
     'inputSchema': {'type': 'object', 'properties': {}}},
]

def chamar(nome, args):
    if nome == 'buscar_recursos':
        return buscar(args.get('termo', ''), args.get('categoria'),
                      args.get('licenca'), args.get('limite', 10), args.get('tag'))
    if nome == 'recomendar':
        return recomendar(args.get('objetivo', ''))
    if nome == 'listar_playbooks':
        return playbooks()
    raise ValueError(f'ferramenta desconhecida: {nome}')

def main():
    for linha in sys.stdin:
        if not linha.strip():
            continue
        req = json.loads(linha)
        metodo, rid = req.get('method'), req.get('id')
        if metodo == 'initialize':
            resultado = {'protocolVersion': '2024-11-05', 'capabilities': {'tools': {}},
                         'serverInfo': {'name': 'biblioteca-ia', 'version': '2.0.0'}}
        elif metodo == 'tools/list':
            resultado = {'tools': FERRAMENTAS}
        elif metodo == 'tools/call':
            p = req.get('params', {})
            try:
                dados = chamar(p.get('name'), p.get('arguments') or {})
                resultado = {'content': [{'type': 'text',
                              'text': json.dumps(dados, ensure_ascii=False, indent=2)}]}
            except Exception as e:
                resultado = {'content': [{'type': 'text', 'text': f'erro: {e}'}], 'isError': True}
        elif rid is None:
            continue
        else:
            resultado = {}
        sys.stdout.write(json.dumps({'jsonrpc': '2.0', 'id': rid, 'result': resultado},
                                    ensure_ascii=False) + '\n')
        sys.stdout.flush()

if __name__ == '__main__':
    main()
