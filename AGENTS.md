# AGENTS.md — Biblioteca IA

Você é um agente consultando a Biblioteca IA, um acervo de recursos para projetos desenvolvidos por IA. Siga estas instruções.

## Objetivo

Antes de iniciar ou planejar um projeto, consulte este acervo para:

1. Descobrir skills, ferramentas, efeitos, assets e boas práticas aplicáveis.
2. Preferir recursos de código aberto com licença permissiva ou CC0.
3. Respeitar a licença, a atribuição e as restrições de cada item.

## Onde ler (nesta ordem)

1. `llms.txt` — mapa rápido do repositório.
2. `data/catalogo.json` — catálogo estruturado (use este para filtrar por categoria, licença e sinalização). Alternativa em linhas: `data/catalogo.jsonl`.
3. `catalogo.md` — catálogo completo em Markdown, com resumo, prioridades por categoria e proposta de estrutura.
4. `checklists/licencas-e-seguranca.md` — regras de licença e segurança antes de integrar qualquer item.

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

## Regras obrigatórias

- ✅ **Código aberto:** pode reutilizar seguindo a licença do item (manter aviso de licença, atribuição e copyleft quando exigidos).
- **REA:** item não aberto/restritivo. Não copie código, assets ou conteúdo protegido. Quando fizer sentido e for lícito/autorizado, use o REA (https://github.com/morluto/rea) para entender como funciona e reimaginar uma versão própria; caso contrário, use apenas como referência/inspiração, via API oficial ou com licença paga.
- ⚠️ **Verificar:** a licença foi confirmada como variável por item/arquivo/pasta/pacote ou parcial (acervos como Openverse/Freesound/Hugging Face, skills por pasta, pastas `ee/` enterprise). Confira a licença do item específico que você vai usar antes de copiar ou integrar; não presuma a licença do acervo inteiro.
- Totais atuais do catálogo: 193 recursos — 128 ✅, 49 REA, 16 ⚠️ (licenças dos ⚠️ conferidas na fonte oficial em 2026-12-30).
- Skills e servidores MCP executam código: leia o `SKILL.md`, os scripts e as permissões antes de instalar ou recomendar.
- Em modelos de IA, a licença dos pesos pode diferir da licença do código; confira o checkpoint exato.
- Nunca exponha chaves de API, tokens, senhas ou dados pessoais em código, commits ou respostas. Este acervo não contém segredos e nenhum segredo deve ser adicionado a ele.
- Ao recomendar itens, cite nome, link oficial, licença e como integrar.
