#!/usr/bin/env python3
"""Tags controladas por item, derivadas do texto do catálogo.

Conceito aprendido de catálogos com taxonomia cruzada: categoria diz onde o
item mora; tags dizem para que serve, em que stack e em que estilo — e cruzam
categorias. Vocabulário fechado e determinístico: nada de tag inventada por
item, para o filtro facetado e os índices derivados ficarem confiáveis.
"""
import re, unicodedata
from urllib.parse import urlparse

# tag -> padrões (sem acento, minúsculos) procurados em nome+descrição+integração
VOCABULARIO = {
    'mcp': [r'\bmcp\b'],
    'skills': [r'\bskills?\b'],
    'agentes': [r'\bagentes?\b', r'\bagent'],
    'react': [r'\breact\b'],
    'vue': [r'\bvue\b'],
    'svelte': [r'\bsvelte\b'],
    'typescript': [r'typescript'],
    'css': [r'\bcss\b', r'tailwind'],
    'design-system': [r'design system', r'componentes', r'\bui kit\b'],
    'animacao': [r'anima', r'motion', r'transi'],
    'scroll': [r'scroll', r'rolagem'],
    '3d': [r'\b3d\b', r'webgl', r'three\.js'],
    'video': [r'v[ií]deo', r'remotion'],
    'audio': [r'[aá]udio', r'\bvoz', r'm[úu]sica', r'tts', r'speech'],
    'imagem': [r'imagem', r'imagens', r'foto', r'ilustra'],
    'icones': [r'[ií]cones'],
    'fontes': [r'fontes', r'tipografia'],
    'dados': [r'\bdados\b', r'dataset', r'banco de dados'],
    'api': [r'\bapi\b', r'\bapis\b'],
    'testes': [r'testes?', r'\btesting\b', r'e2e'],
    'qualidade': [r'lint', r'qualidade', r'code review', r'revis[aã]o'],
    'acessibilidade': [r'acessibilidade', r'\ba11y\b'],
    'performance': [r'performance', r'desempenho'],
    'seo': [r'\bseo\b'],
    'landing': [r'landing'],
    'saas': [r'\bsaas\b'],
    'pagamento': [r'pagamento', r'checkout', r'stripe'],
    'login': [r'\blogin\b', r'autentica', r'\bauth\b'],
    'ia-generativa': [r'generativ', r'difus[aã]o', r'\bllm\b', r'modelo'],
    'prompts': [r'prompts?'],
    'documentacao': [r'documenta', r'\bdocs\b'],
    'curadoria': [r'curadoria', r'awesome', r'lista', r'cat[aá]logo'],
}

def _norm(s):
    return unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower()

def tags_de(item):
    texto = _norm(' '.join(str(item.get(k) or '') for k in
                           ('nome', 'descricao', 'como_integrar', 'categoria')))
    return sorted(t for t, padroes in VOCABULARIO.items()
                  if any(re.search(p, texto) for p in padroes))

def autor_de(item):
    """Autoria/fonte derivada da URL oficial: dono do repo no GitHub ou domínio."""
    url = item.get('url')
    if not url:
        return None
    m = re.match(r'https?://github\.com/([^/]+)/', url)
    if m:
        return m.group(1)
    host = urlparse(url).netloc.lower().removeprefix('www.')
    return host or None
