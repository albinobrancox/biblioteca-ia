# data/

Índices gerados por `scripts/build_catalogo.py` a partir de `catalogo.md`.
**Não edite à mão** — edite o catálogo e regenere. Valide com
`python3 scripts/validar.py`.

| Arquivo | Conteúdo |
|---|---|
| `catalogo.json` | Catálogo completo (schema v3) |
| `catalogo.jsonl` | Um item por linha, para scripts e grep |
| `stats.json` | Totais: itens, categorias, faixas, sinalização (arquivo pequeno, leia primeiro) |
| `busca.json` | Índice leve p/ pouco contexto: `id`, `nome`, `categoria_id`, `tags`, `score`, `faixa`, `sinalizacao` de todos os itens, maior score primeiro |
| `taxonomia.json` | Categoria → total e tags mais usadas nela |
| `tags.json` | Tag → `{count, ids}`, mais usadas primeiro |
| `autores.json` | Autor/fonte → `{count, ids}` |
| `por-categoria/<id>.json` | Só os itens de uma categoria (leitura parcial) |
| `api.json` | Índice da API estática: endpoints, categorias, tags (ver [../API.md](../API.md)) |
| `destaques.json` | Só faixa destaque, resumos ricos, maior nota primeiro |
| `por-tag/<tag>.json` | Itens de uma tag, resumos ricos, maior nota primeiro |
| `metricas-github.json` | Estrelas/forks/atividade coletados, com data |

## Campos de cada item

`id`, `nome`, `url` (oficial), `categoria_id`, `categoria`, `descricao`,
`codigo_aberto` (`sim`/`nao`/`parcial`), `licenca_ou_condicoes`,
`como_integrar`, `sinalizacao`, `rea`, `score` (0–100), `faixa`
(destaque/sólido/nicho/experimental), `score_detalhe`, `estrelas`, `forks`,
`ultimo_push`, `metricas_coletadas_em`, `tags` (vocabulário controlado em
`scripts/tags.py`, cruzam categorias), `autor` (dono do repo ou domínio da
fonte), `verificado_em` (data da última regeneração/conferência).

Ordem por orçamento de contexto: `stats.json` + `busca.json` → `tags.json`/
`taxonomia.json`/`por-categoria/` → `catalogo.jsonl`/`catalogo.json`.
Escolha ids no índice leve e detalhe só eles (MCP `detalhar_recurso`,
`comparar_recursos` p/ 2–5 finalistas; ver `mcp/README.md`).

## Receitas

```bash
# Varrer o acervo leve: top 10 da tag video, só código aberto
jq -r '.itens[] | select(.tags|index("video")) | select(.sinalizacao|startswith("✅")) | "\(.score)\t\(.id)"' data/busca.json | head

# Detalhar um id escolhido sem ler o catálogo inteiro
jq -c 'select(.id=="pixijs-pixijs")' data/catalogo.jsonl

# Animação de scroll, maior nota primeiro
jq -c 'select(.tags|index("scroll")) | {nome, score, faixa, url}' data/catalogo.jsonl | sort -t: -k2 -rn | head

# Só uma categoria, sem ler o catálogo inteiro
jq '.itens | length' data/por-categoria/3.json

# Tags mais usadas
jq -r 'to_entries[:15][] | "\(.value.count)\t\(.key)"' data/tags.json

# Tudo de um autor
jq -r '."anthropics".ids[]' data/autores.json
```
