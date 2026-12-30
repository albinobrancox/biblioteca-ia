# AGENTS.md — Biblioteca IA

Você é um agente consultando a Biblioteca IA, um acervo de recursos para projetos desenvolvidos por IA. Siga estas instruções.

## Objetivo

Antes de iniciar ou planejar um projeto, consulte este acervo para:

1. Descobrir skills, ferramentas, efeitos, assets e boas práticas aplicáveis.
2. Preferir recursos de código aberto com licença permissiva ou CC0.
3. Respeitar a licença, a atribuição e as restrições de cada item.

## Onde ler (nesta ordem)

1. `llms.txt` — mapa rápido do repositório.
2. `data/stats.json` — totais em arquivo pequeno; leia antes do catálogo inteiro.
3. `data/catalogo.json` — catálogo estruturado. Para leitura parcial: `data/por-categoria/<id>.json`, `data/tags.json` (tag → ids), `data/autores.json`, `data/taxonomia.json`. Alternativa em linhas: `data/catalogo.jsonl`. Referência de campos e receitas de busca: `data/README.md`.
4. `playbooks/*.md` — receitas por resultado (landing premium, SaaS, vídeo, agente MCP, IA generativa, conteúdo/SEO). Comece pelo playbook se o objetivo casar com um deles.
5. `catalogo.md` — catálogo completo em Markdown.
6. `checklists/licencas-e-seguranca.md` — regras de licença e segurança antes de integrar qualquer item.
7. `mcp/biblioteca_mcp.py` — servidor MCP local (só biblioteca padrão do Python) com `buscar_recursos`, `recomendar` e `listar_playbooks`.

URLs brutas públicas (sem login nem chave):

- https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/llms.txt
- https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/data/catalogo.json
- https://raw.githubusercontent.com/albinobrancox/biblioteca-ia/main/catalogo.md

## Campos de cada item em data/catalogo.json

- `id`, `nome`, `url` — identificação e link oficial.
- `categoria_id`, `categoria` — 1 Skills/MCP · 2 Infra de agentes · 3 Frontend · 4 Animação web · 5 Vídeo/motion · 6 Mídia/assets · 7 IA generativa · 8 Dados/APIs · 9 Qualidade · 10 Curadorias.
- `descricao` — o que é e para que serve em projetos de IA.
- `codigo_aberto` — `sim`, `nao`, `parcial` ou `verificar`.
- `licenca_ou_condicoes` — licença ou condições de uso.
- `como_integrar` — forma recomendada de integração.
- `sinalizacao` — ✅ código aberto, REA ou ⚠️ verificar.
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
- ⚠️ **Verificar:** a licença foi confirmada como variável por item/arquivo/pasta/pacote ou parcial (acervos como Openverse/Freesound/Hugging Face, skills por pasta, pastas `ee/` enterprise). Confira a licença do item específico que você vai usar antes de copiar ou integrar; não presuma a licença do acervo inteiro.
- Totais atuais do catálogo: 205 recursos — 138 ✅, 49 REA, 17 ⚠️ (licenças conferidas na fonte oficial em 2026-12-30).
- Skills e servidores MCP executam código: leia o `SKILL.md`, os scripts e as permissões antes de instalar ou recomendar.
- Em modelos de IA, a licença dos pesos pode diferir da licença do código; confira o checkpoint exato.
- Nunca exponha chaves de API, tokens, senhas ou dados pessoais em código, commits ou respostas. Este acervo não contém segredos e nenhum segredo deve ser adicionado a ele.
- Ao recomendar itens, cite nome, link oficial, licença e como integrar.

## Anti-monocultura (obrigatório)

A lista é grande de propósito: reduzir o acervo faria tudo que nasce dele ficar parecido. A pontuação orienta, não funila.

- Ao recomendar, apresente **1 opção de maior nota + 1 alternativa de estilo/categoria diferente + 1 curinga de nicho** (`faixa` nicho/experimental) quando fizer sentido.
- Não repita sempre os mesmos itens entre projetos; varie a direção estética e a stack.
- Nicho não é demérito: é diversidade. Item de nicho bem escolhido vale mais que o destaque óbvio repetido.
8. `docs/design-system.md` — tokens, estados e checklist da interface; siga ao mexer no site.
