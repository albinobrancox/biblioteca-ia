#!/usr/bin/env python3
"""Servidor MCP (stdio, JSON-RPC) da Biblioteca IA. Só biblioteca padrão.

Uso: python3 mcp/biblioteca_mcp.py
Ferramentas: buscar_recursos, detalhar_recurso, comparar_recursos,
recomendar, listar_playbooks.
recomendar aplica a regra anti-monocultura: maior nota + alternativa de
categoria/estilo diferente + curinga de nicho.
"""
import json, pathlib, random, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
FAIXAS = ('destaque', 'sólido', 'nicho', 'experimental')

def carregar():
    return json.loads((ROOT / 'data' / 'catalogo.json').read_text(encoding='utf-8'))

def sem_acento(s):
    return unicodedata.normalize('NFKD', str(s)).encode('ascii', 'ignore').decode().lower()

def resumo(it):
    return {k: it.get(k) for k in
            ('id', 'nome', 'url', 'categoria_id', 'categoria', 'descricao',
             'codigo_aberto', 'licenca_ou_condicoes', 'como_integrar',
             'sinalizacao', 'rea', 'score', 'faixa', 'estrelas', 'forks',
             'tags', 'autor')}

def buscar(termo='', categoria=None, licenca=None, limite=10, tag=None,
           faixa=None, score_minimo=None, somente_codigo_aberto=False):
    itens = carregar()['itens']
    termos = sem_acento(termo).split()
    faixa_norm = None
    if faixa:
        faixa_norm = next((f for f in FAIXAS if sem_acento(f) == sem_acento(faixa)), None)
        if faixa_norm is None:
            raise ValueError(f'faixa inválida: {faixa!r} (use {", ".join(FAIXAS)})')
    def ok(it):
        texto = sem_acento(it['nome'] + ' ' + it['descricao'] + ' ' + it['categoria']
                           + ' ' + ' '.join(it.get('tags') or []))
        if termos and not all(t in texto for t in termos):
            return False
        if categoria and sem_acento(categoria) not in sem_acento(it['categoria']) \
                and str(categoria) != str(it['categoria_id']):
            return False
        if tag and sem_acento(tag) not in [sem_acento(t) for t in (it.get('tags') or [])]:
            return False
        if licenca and sem_acento(licenca) not in sem_acento(it['licenca_ou_condicoes']) \
                and sem_acento(licenca) != sem_acento(it['codigo_aberto']):
            return False
        if faixa_norm and it.get('faixa') != faixa_norm:
            return False
        if score_minimo is not None and (it.get('score') or 0) < float(score_minimo):
            return False
        if somente_codigo_aberto and not ('✅' in it['sinalizacao'] and not it.get('rea')):
            return False
        return True
    achados = sorted((it for it in itens if ok(it)),
                     key=lambda it: -(it.get('score') or 0))
    limite = max(1, min(int(limite), 60))
    return [resumo(it) for it in achados[:limite]]

def encontrar(consulta):
    """Item por id exato ou nome (exato, depois trecho único). Erro traz sugestões."""
    itens = carregar()['itens']
    q = str(consulta or '').strip()
    if not q:
        raise ValueError('informe id ou nome do recurso')
    for it in itens:
        if it['id'] == q or sem_acento(it['nome']) == sem_acento(q):
            return it
    trecho = [it for it in itens if sem_acento(q) in sem_acento(it['nome'])
              or sem_acento(q) in it['id']]
    if len(trecho) == 1:
        return trecho[0]
    sugestoes = [it['id'] for it in trecho[:8]]
    raise ValueError(f'recurso não encontrado: {q!r}'
                     + (f'; parecidos: {", ".join(sugestoes)}' if sugestoes else
                        '; use buscar_recursos para achar o id'))

def detalhar(consulta):
    return encontrar(consulta)

def comparar(ids):
    if not isinstance(ids, list) or not 2 <= len(ids) <= 5:
        raise ValueError('comparar_recursos pede de 2 a 5 ids')
    itens = [encontrar(i) for i in ids]
    comuns = set(itens[0].get('tags') or [])
    for it in itens[1:]:
        comuns &= set(it.get('tags') or [])
    return {
        'itens': [resumo(it) for it in itens],
        'maior_score': max(itens, key=lambda it: it.get('score') or 0)['id'],
        'tags_em_comum': sorted(comuns),
        'regra': 'Score orienta, não decide: confira licença/sinalização e '
                 'prefira variar estilo entre projetos (anti-monocultura).',
    }

def recomendar(objetivo, somente_codigo_aberto=False):
    # Casa por sobreposição de palavras do objetivo (não exige todas):
    # "criar um jogo no navegador" acha itens de jogo mesmo sem "navegador".
    vazias = {'a', 'o', 'e', 'de', 'do', 'da', 'em', 'no', 'na', 'para', 'com',
              'um', 'uma', 'que', 'criar', 'fazer', 'quero', 'preciso'}
    termos = [t for t in sem_acento(objetivo).split() if t not in vazias and len(t) > 2]
    pontuados = []
    for it in carregar()['itens']:
        if somente_codigo_aberto and not ('✅' in it['sinalizacao'] and not it.get('rea')):
            continue
        texto = sem_acento(it['nome'] + ' ' + it['descricao'] + ' ' + it['categoria']
                           + ' ' + ' '.join(it.get('tags') or []))
        hits = sum(1 for t in termos if t in texto)
        pontuados.append((hits, it))
    com_hits = [p for p in pontuados if p[0] > 0] or pontuados
    com_hits.sort(key=lambda p: (-p[0], -(p[1].get('score') or 0)))
    candidatos = [resumo(it) for _, it in com_hits[:60]]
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
    {'name': 'buscar_recursos',
     'description': 'Busca no acervo por termo (sem acento também casa), categoria (nome ou id 1-10), licença, tag (vocabulário em data/tags.json), faixa, score mínimo e só código aberto. Retorna resumos com id, ordenados por score.',
     'inputSchema': {'type': 'object', 'properties': {
         'termo': {'type': 'string'}, 'categoria': {'type': 'string'},
         'licenca': {'type': 'string'}, 'tag': {'type': 'string'},
         'faixa': {'type': 'string', 'enum': list(FAIXAS)},
         'score_minimo': {'type': 'number', 'minimum': 0, 'maximum': 100},
         'somente_codigo_aberto': {'type': 'boolean'},
         'limite': {'type': 'integer', 'minimum': 1, 'maximum': 60}}}},
    {'name': 'detalhar_recurso',
     'description': 'Retorno completo de um recurso por id ou nome: licença, sinalização, score_detalhe, métricas, tags, como integrar. Use o id vindo de buscar_recursos ou de data/busca.json.',
     'inputSchema': {'type': 'object', 'properties': {
         'id_ou_nome': {'type': 'string'}}, 'required': ['id_ou_nome']}},
    {'name': 'comparar_recursos',
     'description': 'Compara 2 a 5 recursos lado a lado (score, faixa, licença, sinalização, tags, como integrar) e aponta maior score e tags em comum.',
     'inputSchema': {'type': 'object', 'properties': {
         'ids': {'type': 'array', 'items': {'type': 'string'},
                 'minItems': 2, 'maxItems': 5}}, 'required': ['ids']}},
    {'name': 'recomendar',
     'description': 'Recomenda para um objetivo: maior nota + alternativa de estilo diferente + curinga de nicho. somente_codigo_aberto restringe a itens ✅.',
     'inputSchema': {'type': 'object', 'properties': {
         'objetivo': {'type': 'string'},
         'somente_codigo_aberto': {'type': 'boolean'}},
                     'required': ['objetivo']}},
    {'name': 'listar_playbooks', 'description': 'Lista os playbooks por resultado.',
     'inputSchema': {'type': 'object', 'properties': {}}},
]

def chamar(nome, args):
    if nome == 'buscar_recursos':
        return buscar(args.get('termo', ''), args.get('categoria'),
                      args.get('licenca'), args.get('limite', 10), args.get('tag'),
                      args.get('faixa'), args.get('score_minimo'),
                      bool(args.get('somente_codigo_aberto')))
    if nome == 'detalhar_recurso':
        return detalhar(args.get('id_ou_nome') or args.get('id') or args.get('nome'))
    if nome == 'comparar_recursos':
        return comparar(args.get('ids'))
    if nome == 'recomendar':
        return recomendar(args.get('objetivo', ''),
                          bool(args.get('somente_codigo_aberto')))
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
                         'serverInfo': {'name': 'biblioteca-ia', 'version': '2.1.0'}}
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
