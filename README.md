# Biblioteca IA

Acervo categorizado de recursos para projetos desenvolvidos por IA e agentes: skills e suas usabilidades, portfólio de efeitos de frontend, página e vídeo, bancos de imagens e assets, ferramentas, dados e boas práticas.

A ideia é simples: **antes de iniciar um projeto, o agente consulta esta biblioteca** para conhecer as possibilidades disponíveis, escolher materiais reutilizáveis e respeitar as licenças de cada item.

## Acesso rápido

- **Interface web:** https://albinobrancox.github.io/biblioteca-ia/
- **Catálogo completo (Markdown):** [catalogo.md](catalogo.md)
- **Catálogo para agentes (JSON):** [data/catalogo.json](data/catalogo.json)
- **Catálogo em linhas (JSONL):** [data/catalogo.jsonl](data/catalogo.jsonl)
- **Instruções para agentes:** [AGENTS.md](AGENTS.md)
- **Índice para LLMs:** [llms.txt](llms.txt)

## Como um agente consome este acervo

### Opção 1 — ler os arquivos brutos (mais simples)

Aponte o agente para estas URLs públicas, sem nenhuma chave ou login:

- `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/llms.txt`
- `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/AGENTS.md`
- `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/data/catalogo.json`
- `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/catalogo.md`

Prompt pronto para colar no início de outro projeto:

```text
Antes de começar, consulte a Biblioteca IA em
https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/llms.txt
e siga as instruções de
https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/AGENTS.md
Use data/catalogo.json para escolher skills, efeitos, assets e boas práticas
adequados a este projeto, respeitando a licença e a sinalização de cada item.
```

### Opção 2 — clonar ou usar como submódulo

```bash
git clone https://github.com/albinobrancox/biblioteca-ia.git
# ou, dentro de outro projeto:
git submodule add https://github.com/albinobrancox/biblioteca-ia.git biblioteca-ia
```

### Opção 3 — GitHub MCP

Agentes com acesso ao servidor MCP oficial do GitHub podem ler este repositório (`albinobrancox/biblioteca-ia`) diretamente pelas ferramentas de leitura de arquivos e busca de código.

## Sinalização de licenças

- ✅ **Código aberto** — licença indicada no item; reutilizar seguindo os termos dela (aviso, atribuição, copyleft etc.).
- **REA** — item não aberto ou restritivo, sinalizado como candidato a estudo com o [REA — Reverse Engineer Anything](https://github.com/morluto/rea) para entender como funciona e reimaginar uma versão própria, sempre dentro da lei e dos termos aplicáveis. Não copiar código, assets ou conteúdo protegido sem permissão.
- ⚠️ **Híbrido** — licença confirmada como variável por item/arquivo/pasta/pacote ou parcial (ex.: acervos como Openverse/Freesound, pastas enterprise); conferir o item específico antes de qualquer cópia ou integração.

Totais do catálogo (verificação de licenças em 2026-12-31): **277 recursos** — 192 ✅ código aberto, 53 REA e 32 ⚠️ híbrido (licença variável por item — conferir o item específico).

## v2: pontuação, playbooks e MCP

- **Score 0–100 por item** no JSON (`score`, `faixa`, `score_detalhe`, `estrelas`, `forks`, `ultimo_push`): estrelas em escala logarítmica, forks, atividade, licença e integração. Fórmula aberta em [scripts/pontuar.py](scripts/pontuar.py); métricas reais em [data/metricas-github.json](data/metricas-github.json). Faixas: destaque, sólido, nicho, experimental — nicho é diversidade, não demérito.
- **Anti-monocultura:** a lista não encolhe. Recomendação boa = maior nota + alternativa de estilo diferente + curinga de nicho, sem repetir sempre os mesmos itens.
- **Playbooks** em [playbooks/](playbooks/): landing premium, SaaS com login/pagamento, vídeo de produto, agente com MCP/skills, app de IA generativa, site de conteúdo/SEO.
- **API pública** em [API.md](API.md): Worker com `GET /stats`, `/buscar`, `/item/<id>` e `/recomendar` (sem chave, sem IA) + endpoints estáticos `data/api.json`, `data/por-tag/<tag>.json` e `data/destaques.json` para consultar sem baixar o catálogo.
- **MCP local** em [mcp/biblioteca_mcp.py](mcp/biblioteca_mcp.py) (só biblioteca padrão): `buscar_recursos` (com faixa, score mínimo e só código aberto), `detalhar_recurso`, `comparar_recursos`, `recomendar`, `listar_playbooks`. Para pouco contexto, [data/busca.json](data/busca.json) traz todos os itens em versão leve (id, tags, score, faixa, sinalização).

## Estrutura

```text
biblioteca-ia/
├── AGENTS.md            # como agentes devem consultar a biblioteca
├── CLAUDE.md            # aponta para AGENTS.md
├── llms.txt             # índice machine-readable
├── catalogo.md          # catálogo completo categorizado
├── data/                # catalogo.json e catalogo.jsonl para agentes/scripts
├── docs/                # interface web (GitHub Pages)
├── skills/              # skills próprias/validadas (só licença compatível)
├── templates/           # starters próprios
├── checklists/          # licenças, segurança, qualidade
├── referencias-rea/     # só links e notas de inspiração (nada copiado)
├── licencas/            # avisos e registro de atribuições
└── scripts/             # regeneração do catálogo JSON
```

## Segurança

Este repositório é público e **não contém chaves de API, tokens, senhas nem dados pessoais**. Nunca commite segredos aqui: use variáveis de ambiente e o cofre de segredos da sua ferramenta. Veja [SECURITY.md](SECURITY.md) e [checklists/licencas-e-seguranca.md](checklists/licencas-e-seguranca.md).

## Licença deste acervo

A curadoria e os textos originais deste repositório ainda não têm uma licença de reutilização concedida. Cada recurso listado pertence aos seus respectivos autores e segue a licença indicada no próprio item.
