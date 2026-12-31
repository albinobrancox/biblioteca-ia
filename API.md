# API pública da Biblioteca IA

Consulta sem login, sem chave e sem baixar o catálogo inteiro.
Dois caminhos: **estática** (arquivos JSON no GitHub, sempre no ar) e
**Worker** (busca/recomendação prontas). Respeite licença e sinalização
de cada item: ✅ reutilizar seguindo a licença · REA referência, não
copiar · ⚠️ conferir o item específico antes de usar.

## Como um agente deve usar

1. `GET /stats` (ou `data/stats.json`) — totais e tags existentes.
2. `GET /buscar?...` — candidatos enxutos já com licença, nota e tags.
3. `GET /item/<id>` — detalhe completo só dos finalistas.
4. Ou direto: `GET /recomendar?objetivo=...` — maior nota + alternativa
   de estilo diferente + curinga de nicho (anti-monocultura).

## API do Worker

Base: `https://biblioteca-ia.albinobrancox.workers.dev`
GET aberto (CORS `*`), sem IA e sem gastar cota. Limite: 60 consultas/min por IP.

| Endpoint | O que faz |
|---|---|
| `GET /` | Índice dos endpoints |
| `GET /stats` | Totais por categoria/faixa/sinalização e lista de tags |
| `GET /buscar` | Busca com filtros (abaixo), maior relevância/nota primeiro |
| `GET /item/<id>` | Item completo, com `score_detalhe` e métricas |
| `GET /recomendar?objetivo=...` | 3 papéis: Maior nota, Alternativa, Curinga de nicho |

Parâmetros de `/buscar` (todos opcionais, combináveis):
`q` (texto, entende intenções em pt-BR), `tag`, `categoria` (1–10),
`faixa` (`destaque|sólido|nicho|experimental`), `nota_min` (0–100),
`aberto=1` (só ✅ código aberto), `limite` (1–50, padrão 10).
`/recomendar` aceita `objetivo` (obrigatório) e `aberto=1`.

```bash
curl "https://biblioteca-ia.albinobrancox.workers.dev/buscar?q=jogo&aberto=1&limite=3"
curl "https://biblioteca-ia.albinobrancox.workers.dev/recomendar?objetivo=loja+online+com+pagamento"
curl "https://biblioteca-ia.albinobrancox.workers.dev/item/pixijs-pixijs"
```

Resposta de `/buscar` (resumo): `{total, limite, itens:[{id, nome, url,
categoria, descricao, score, faixa, sinalizacao, licenca, tags, autor,
como_integrar}]}`. Erros são JSON com `erro` e status 400/404/429.

## API estática (GitHub raw)

Base: `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/`
Índice machine-readable: [`data/api.json`](data/api.json).

| Arquivo | Conteúdo |
|---|---|
| `data/api.json` | Índice: endpoints, categorias e tags |
| `data/stats.json` | Totais (arquivo pequeno, leia primeiro) |
| `data/busca.json` | Todos os itens em versão leve, maior nota primeiro |
| `data/destaques.json` | Só faixa destaque, resumos ricos |
| `data/por-tag/<tag>.json` | Itens de uma tag, resumos ricos (ex.: `por-tag/video.json`) |
| `data/por-categoria/<id>.json` | Itens completos de uma categoria |
| `data/tags.json` · `data/taxonomia.json` · `data/autores.json` | Índices tag/categoria/autor → ids |
| `data/catalogo.json` · `data/catalogo.jsonl` | Catálogo completo |

```bash
# Top da tag video, só código aberto, sem baixar o catálogo
curl -s https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/data/por-tag/video.json \
  | jq -r '.itens[] | select(.sinalizacao|startswith("✅")) | "\(.score)\t\(.id)"' | head
```

Tudo é gerado por `scripts/build_catalogo.py` a partir de `catalogo.md`
e conferido por `scripts/validar.py` — o curador regenera a cada
varredura. Campos de cada item: ver [data/README.md](data/README.md).
Também há MCP local ([mcp/](mcp/)) com buscar/detalhar/comparar/recomendar.
