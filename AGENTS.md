# AGENTS.md — Biblioteca IA

Você é um agente consultando a Biblioteca IA, um acervo de recursos para projetos desenvolvidos por IA. Siga estas instruções.

## Objetivo

Antes de iniciar ou planejar um projeto, consulte este acervo para:

1. Descobrir skills, ferramentas, efeitos, assets e boas práticas aplicáveis.
2. Preferir recursos de código aberto com licença permissiva ou CC0.
3. Respeitar a licença, a atribuição e as restrições de cada item.

## Onde ler (por orçamento de contexto)

1. **Mínimo:** `llms.txt` (mapa) + `data/stats.json` (totais) + `data/busca.json` — índice leve de todos os itens (`id`, `nome`, `categoria_id`, `tags`, `score`, `faixa`, `sinalizacao`, maior score primeiro). Varra, escolha ids, detalhe só os escolhidos.
2. **Médio:** `data/tags.json` (tag → ids), `data/taxonomia.json` (categoria → total/tags), `data/autores.json`, ou `data/por-categoria/<id>.json` (só uma categoria, itens completos).
3. **Completo:** `data/catalogo.json` / `data/catalogo.jsonl` (um item por linha, bom p/ grep/jq) e `catalogo.md`. Campos e receitas: `data/README.md`.
4. `playbooks/*.md` — receitas por resultado (landing premium, SaaS, vídeo, agente MCP, IA generativa, conteúdo/SEO). Comece pelo playbook se o objetivo casar com um deles.
5. `checklists/licencas-e-seguranca.md` — antes de integrar qualquer item.
6. **API pública** (`API.md`): Worker `GET https://biblioteca-ia.albinobrancox.workers.dev/stats|/buscar?q=&tag=&categoria=&faixa=&nota_min=&aberto=1&limite=|/item/<id>|/recomendar?objetivo=` (sem chave/IA) ou estática `data/api.json`, `data/por-tag/<tag>.json`, `data/destaques.json`. Fluxo: stats/buscar → item dos finalistas → recomendar.
7. **MCP local** (`python3 mcp/biblioteca_mcp.py`, só stdlib): `buscar_recursos(termo, categoria, licenca, tag, faixa, score_minimo, somente_codigo_aberto, limite)`, `detalhar_recurso(id_ou_nome)` (item completo), `comparar_recursos(ids)` (2–5 lado a lado), `recomendar(objetivo, somente_codigo_aberto)` (maior nota + alternativa + curinga), `listar_playbooks()`. Fluxo: buscar → detalhar/comparar os finalistas → recomendar.

URLs brutas públicas (sem login nem chave), base `https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/`:

- `llms.txt` · `AGENTS.md` · `data/stats.json` · `data/busca.json` · `data/tags.json`
- `data/catalogo.json` · `data/catalogo.jsonl` · `catalogo.md` · `mcp/biblioteca_mcp.py`

## Receitas rápidas por objetivo

| Objetivo | Comece por | Filtre |
|---|---|---|
| Landing com vídeo/animação | `playbooks/landing-premium.md` + `video-de-produto.md` | tags `landing`, `video`, `scroll`, `animacao`; categorias 3, 4, 5 |
| Agente com MCP/skills | `playbooks/agente-mcp-skills.md` | tags `mcp`, `skills`, `agentes`; categorias 1, 2 |
| SaaS com login/pagamento | `playbooks/saas-login-pagamento.md` | tags `saas`, `login`, `api`; categorias 3, 8, 9 |
| App de IA generativa | `playbooks/app-ia-generativa.md` | tags `ia-generativa`, `imagem`, `audio`; categoria 7 |
| Site de conteúdo/SEO | `playbooks/site-conteudo-seo.md` | tags `seo`, `documentacao`, `performance`; categorias 3, 10 |
| Jogo/3D no navegador | `data/busca.json` | tags `3d`, `animacao`, `imagem`; categorias 4, 6 |

Em qualquer receita: maior nota + alternativa de estilo diferente + curinga de nicho, conferindo licença/sinalização de cada escolhido.

## Campos de cada item em data/catalogo.json

- `id`, `nome`, `url` — identificação e link oficial.
- `categoria_id`, `categoria` — 1 Skills/MCP · 2 Infra de agentes · 3 Frontend · 4 Animação web · 5 Vídeo/motion · 6 Mídia/assets · 7 IA generativa · 8 Dados/APIs · 9 Qualidade · 10 Curadorias.
- `descricao` — o que é e para que serve em projetos de IA.
- `codigo_aberto` — `sim`, `nao`, `parcial` ou `verificar` (os dois últimos = status **Híbrido** ⚠️; valores de máquina mantidos por compatibilidade, assim como a chave `verificar` em `data/stats.json`).
- `licenca_ou_condicoes` — licença ou condições de uso.
- `como_integrar` — forma recomendada de integração.
- `sinalizacao` — ✅ código aberto, REA ou ⚠️ híbrido (licença variável por item; conferir o item específico).
- `rea` — `true` quando o item é candidato a estudo com o REA.
- `score` (0–100) e `faixa` (`destaque` ≥85 · `sólido` ≥65 · `nicho` ≥45 · `experimental` <45) — pontuação transparente; fórmula e componentes em `score_detalhe` e `scripts/pontuar.py`. Item GitHub: estrelas (log) 45 + forks 15 + atividade 15 + licença 15 + integração 10. Fora do GitHub: licença/integração/clareza + baseline neutro declarado, sem métrica inventada.
- `estrelas`, `forks`, `ultimo_push`, `metricas_coletadas_em` — métricas reais do GitHub quando coletadas; `null` quando não há dado.
- `tags` — vocabulário controlado (`scripts/tags.py`) que cruza categorias: stack (`react`, `css`), uso (`landing`, `saas`), efeito (`scroll`, `3d`), área (`video`, `dados`). Filtre por tag antes de ler descrições.
- `autor` — dono do repositório ou domínio da fonte oficial. Ao citar um item, credite o autor e linke a `url` oficial.
- `verificado_em` — data da última regeneração/conferência do registro.
- O JSON tem `versao_schema: 3` e lista `playbooks`. Arquivos em `data/` são gerados por `scripts/build_catalogo.py`; não edite à mão. Valide com `python3 scripts/validar.py`.

## Regras obrigatórias

- ✅ **Código aberto:** pode reutilizar seguindo a licença do item (manter aviso de licença, atribuição e copyleft quando exigidos).
- **REA:** item não aberto/restritivo. Não copie código, assets ou conteúdo protegido. Quando fizer sentido e for lícito/autorizado, use o REA (https://github.com/morluto/rea) para entender como funciona e reimaginar uma versão própria; caso contrário, use apenas como referência/inspiração, via API oficial ou com licença paga.
- ⚠️ **Híbrido:** a licença foi confirmada como variável por item/arquivo/pasta/pacote ou parcial (acervos como Openverse/Freesound/Hugging Face, skills por pasta, pastas `ee/` enterprise). Confira a licença do item específico que você vai usar antes de copiar ou integrar; não presuma a licença do acervo inteiro.
- Totais atuais do catálogo: 373 recursos — 260 ✅, 57 REA, 56 ⚠️ (licenças conferidas na fonte oficial em 2027-01-01).
- Skills e servidores MCP executam código: leia o `SKILL.md`, os scripts e as permissões antes de instalar ou recomendar.
- Em modelos de IA, a licença dos pesos pode diferir da licença do código; confira o checkpoint exato.
- Nunca exponha chaves de API, tokens, senhas ou dados pessoais em código, commits ou respostas. Este acervo não contém segredos e nenhum segredo deve ser adicionado a ele.
- Ao recomendar itens, cite nome, link oficial, licença e como integrar.

## Anti-monocultura (obrigatório)

A lista é grande de propósito: reduzir o acervo faria tudo que nasce dele ficar parecido. A pontuação orienta, não funila.

- Ao recomendar, apresente **1 opção de maior nota + 1 alternativa de estilo/categoria diferente + 1 curinga de nicho** (`faixa` nicho/experimental) quando fizer sentido.
- Não repita sempre os mesmos itens entre projetos; varie a direção estética e a stack.
- Nicho não é demérito: é diversidade. Item de nicho bem escolhido vale mais que o destaque óbvio repetido.

Ao mexer no site, siga `docs/design-system.md` (tokens, estados, checklist).
