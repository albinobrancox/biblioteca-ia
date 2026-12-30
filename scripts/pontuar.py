#!/usr/bin/env python3
"""Pontuação transparente (0-100) dos itens da Biblioteca IA.

Uso:
  python3 scripts/pontuar.py            # recalcula a partir de data/metricas-github.json
  python3 scripts/pontuar.py --coletar  # atualiza métricas via API pública do GitHub (sem token)
Depois rode scripts/build_catalogo.py para regenerar os JSON com as notas.

Fórmula (componentes gravados em score_detalhe de cada item):
- Item GitHub com métricas: estrelas 45 (log10), forks 15 (log10),
  atividade 15 (última atualização), licença 15, integração 10.
- Item GitHub sem métricas coletadas: renormaliza licença+integração.
- Item fora do GitHub: licença 40, integração 25, clareza da sinalização 15
  e baseline neutro de popularidade 10/20 declarado (sem métrica inventada).
Faixas: >=85 destaque · >=65 sólido · >=45 nicho · <45 experimental.
Nicho não é demérito: é diversidade (ver regra anti-monocultura no AGENTS.md).
"""
import json, math, pathlib, re, sys, urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
METRICAS = ROOT / 'data' / 'metricas-github.json'
COLETA = '2026-12-30'

def repo_de(url):
    m = re.search(r'github\.com/([\w.-]+)/([\w.-]+)', url or '')
    return (m.group(1) + '/' + m.group(2).removesuffix('.git')) if m else None

def licenca_pts(item, maximo):
    base = {'sim': 1.0, 'parcial': 0.6, 'verificar': 0.4, 'nao': 0.2}.get(item['codigo_aberto'], 0.4)
    return round(base * maximo, 1)

def integracao_pts(item, maximo):
    t = item['como_integrar'].lower()
    if re.search(r'npm|pip|install|instalar|docker|cli|sdk|api', t): fracao = 1.0
    elif re.search(r'template|starter|componente|import', t): fracao = 0.85
    elif re.search(r'link|refer|inspira|estud', t): fracao = 0.55
    else: fracao = 0.7
    return round(fracao * maximo, 1)

def atividade_pts(atualizado_em, arquivado):
    if arquivado: return 0.0
    try:
        dt = datetime.fromisoformat(atualizado_em.replace('Z', '+00:00'))
    except Exception:
        return 5.0
    dias = (datetime.now(timezone.utc) - dt).days
    for limite, pts in [(30, 15), (90, 12), (180, 9), (365, 6), (730, 3)]:
        if dias <= limite: return float(pts)
    return 1.0

def faixa(score):
    return 'destaque' if score >= 85 else 'sólido' if score >= 65 else 'nicho' if score >= 45 else 'experimental'

def pontuar(item, metricas):
    repo = repo_de(item.get('url'))
    m = metricas.get(repo) if repo else None
    detalhe = {}
    if repo and m:
        detalhe['estrelas'] = round(min(45, math.log10(m['estrelas'] + 1) / 5.3 * 45), 1)
        detalhe['forks'] = round(min(15, math.log10(m['forks'] + 1) / 4.7 * 15), 1)
        detalhe['atividade'] = atividade_pts(m.get('atualizado_em', ''), m.get('arquivado'))
        detalhe['licenca'] = licenca_pts(item, 15)
        detalhe['integracao'] = integracao_pts(item, 10)
        score = round(sum(detalhe.values()))
        item.update(estrelas=m['estrelas'], forks=m['forks'],
                    ultimo_push=m.get('atualizado_em'), metricas_coletadas_em=COLETA)
    elif repo:
        bruto = licenca_pts(item, 15) + integracao_pts(item, 10)
        detalhe = {'licenca': licenca_pts(item, 15), 'integracao': integracao_pts(item, 10),
                   'renormalizado_sem_metricas': True}
        score = round(bruto / 25 * 100)
        item.update(estrelas=None, forks=None, ultimo_push=None, metricas_coletadas_em=None)
    else:
        clareza = 15 if item['sinalizacao'].startswith('✅') else 10 if '⚠' in item['sinalizacao'] else 8
        detalhe = {'licenca': licenca_pts(item, 40), 'integracao': integracao_pts(item, 25),
                   'clareza_sinalizacao': clareza, 'baseline_neutro_popularidade': 10}
        score = round(sum(v for v in detalhe.values() if isinstance(v, (int, float))))
        item.update(estrelas=None, forks=None, ultimo_push=None, metricas_coletadas_em=None)
    item['score'] = max(0, min(100, score))
    item['faixa'] = faixa(item['score'])
    item['score_detalhe'] = detalhe
    return item

def carregar_metricas():
    if METRICAS.exists():
        return json.loads(METRICAS.read_text(encoding='utf-8'))
    return {}

def coletar():
    data = json.loads((ROOT / 'data' / 'catalogo.json').read_text(encoding='utf-8'))
    metricas = carregar_metricas()
    for item in data['itens']:
        repo = repo_de(item.get('url'))
        if not repo or metricas.get(repo):
            continue
        req = urllib.request.Request(f'https://api.github.com/repos/{repo}',
                                     headers={'Accept': 'application/vnd.github+json',
                                              'User-Agent': 'biblioteca-ia-curador'})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                d = json.load(r)
            metricas[repo] = {'estrelas': d['stargazers_count'], 'forks': d['forks_count'],
                              'atualizado_em': d.get('pushed_at') or d.get('updated_at'),
                              'arquivado': bool(d.get('archived'))}
            print('ok', repo)
        except Exception as e:
            print('sem métrica', repo, e)
    METRICAS.write_text(json.dumps(metricas, ensure_ascii=False, indent=2, sort_keys=True) + '\n',
                        encoding='utf-8')

if __name__ == '__main__':
    if '--coletar' in sys.argv:
        coletar()
    print(f"{sum(1 for v in carregar_metricas().values() if v)} repos com métricas em {METRICAS.name}")
