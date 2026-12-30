# MCP da Biblioteca IA

Servidor MCP local, só biblioteca padrão do Python 3.

```bash
python3 mcp/biblioteca_mcp.py
```

## Ferramentas

- `buscar_recursos(termo, categoria, licenca, tag, faixa, score_minimo, somente_codigo_aberto, limite)` — resumos com `id`, maior score primeiro. Termo casa sem acento; `categoria` aceita nome ou id (1–10); `faixa`: destaque/sólido/nicho/experimental; `somente_codigo_aberto` restringe a itens ✅.
- `detalhar_recurso(id_ou_nome)` — item completo: licença, sinalização, `score_detalhe`, métricas, tags, como integrar.
- `comparar_recursos(ids)` — 2–5 itens lado a lado, com maior score e tags em comum.
- `recomendar(objetivo, somente_codigo_aberto)` — maior nota + alternativa de estilo diferente + curinga de nicho (anti-monocultura).
- `listar_playbooks()` — receitas por resultado.

Fluxo sugerido: `buscar_recursos` (ou varrer `data/busca.json`) →
`detalhar_recurso`/`comparar_recursos` nos finalistas → conferir
licença/sinalização antes de integrar.
