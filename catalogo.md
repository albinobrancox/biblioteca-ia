# Biblioteca de recursos para projetos desenvolvidos por IA/agentes — pesquisa categorizada

> **Etapa:** pesquisar, listar, categorizar e verificar licenças. Nada foi baixado, copiado, clonado ou integrado.
> **Data:** 2026-12-30 · **Idioma:** pt-BR · Pesquisa na internet priorizando repositórios e sites oficiais. Em 2026-12-30, os 41 itens que estavam como ⚠️/verificar foram conferidos um a um na fonte oficial (arquivo `LICENSE` ou página oficial de licenças/termos): os confirmados abertos viraram ✅, um restritivo (Lygia) virou REA e os de licença por item/pasta/pacote seguem ⚠️ com a regra confirmada. Mesmo assim, antes de integrar, reconfirmar a licença da versão exata.
> **Sinalização (253 itens):** ✅ código aberto confirmado, com licença (173) · **REA** item não aberto/restritivo, candidato a estudo com o [REA — Reverse Engineer Anything](https://github.com/morluto/rea) para entender como funciona e reimaginar uma versão própria, sempre dentro da lei e dos termos aplicáveis; não copiar código, assets ou conteúdo protegido sem permissão (53) · ⚠️ licença confirmada como variável por item/arquivo/pasta/pacote ou parcial — conferir o item específico antes de usar (27).

## Resumo

Foram listadas **253 linhas de recursos** (algumas agrupam projetos relacionados) em 10 categorias (skills/MCP, infraestrutura de agentes, frontend, animação web, vídeo/motion, mídia/assets, IA generativa, dados/APIs, qualidade, curadorias). O padrão mais útil para agentes em 2026 é: **Agent Skills (`SKILL.md`) + `AGENTS.md` + MCP + `llms.txt`/Context7** para contexto; **shadcn/ui + registries compatíveis (Magic UI, React Bits) + Motion/GSAP/Three.js** para frontend com efeito; **HyperFrames/Motion Canvas/Revideo (abertos) vs. Remotion (source-available)** para vídeo programático; **CC0 (Kenney, Poly Haven, ambientCG) e licenças próprias permissivas (Unsplash/Pexels/Pixabay)** para assets; e **ComfyUI (GPL-3.0) com pesos cuja licença varia por modelo** — o maior risco jurídico está nos **pesos de modelos** e em bibliotecas “grátis mas não abertas” (GSAP, Remotion, Aceternity, Tailwind Plus, React Bits/Commons Clause).

### Prioridades para popular primeiro (top por categoria)

| Categoria | Popular primeiro |
|---|---|
| 1. Skills/MCP | `AGENTS.md`, `llms.txt`, morluto/rea, mattpocock/skills, obra/superpowers, ui-ux-pro-max-skill, taste-skill, impeccable, archify, VoltAgent/claude-code-skills, MCP Registry oficial, Context7, Playwright MCP, GitHub MCP, Mcp-Brasil |
| 2. Infra agentes | LangGraph, OpenAI Agents SDK, Microsoft Agent Framework, Google ADK, Pydantic AI, Mastra, LlamaIndex, Haystack, Mem0/Letta, Langfuse, promptfoo, Guardrails AI |
| 3. Frontend | shadcn/ui, Tailwind CSS, Radix/Base UI (via shadcn), MUI, Ant Design, Mantine, Chakra, Vuetify, Magic UI |
| 4. Animação | Motion, GSAP (dependência, não vendorizar), Three.js + exemplos, Lenis, Anime.js, Codrops demos, React Bits, Magic UI |
| 5. Vídeo | HyperFrames, Motion Canvas, Revideo, Manim, FFmpeg, MoviePy/Editly, Lottie (player), whisper.cpp p/ legendas; Remotion só com licença conferida |
| 6. Mídia | Kenney, Poly Haven, ambientCG, Lucide, Tabler, Google Fonts/Fontsource, Unsplash/Pexels/Pixabay (via API/link), Openverse/Wikimedia (por arquivo) |
| 7. IA generativa | ComfyUI, Diffusers, FLUX.1 schnell (Apache-2.0), SDXL, Wan, CogVideoX/LTX-Video, Whisper, Kokoro, rembg, Real-ESRGAN |
| 8. Dados/APIs | public-apis, BrasilAPI, IBGE, BCB, dados.gov.br, OpenStreetMap/Nominatim, Open-Meteo (atenção comercial), Openverse API |
| 9. Qualidade | Playwright, Vitest, ESLint+Prettier, axe-core, Lighthouse CI, Storybook, Style Dictionary, Gitleaks, Semgrep, Renovate/Dependabot |
| 10. Curadorias | sindresorhus/awesome, awesome-design-stack, vostoklabs/ui-catalogue (só referência/inspiração — direitos dos criadores), Awwwards, Land-book/Lapa Ninja, Mobbin/Refero, Godly/Recent, SiteInspire, Codrops |

---

## 1. Skills para agentes de IA e sua usabilidade

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar na biblioteca | Sinalização |
|---|---|---|---|---|---|
| [AGENTS.md](https://agents.md/) | Convenção de instruções do projeto p/ agentes de código (build, testes, convenções); governança Agentic AI Foundation/Linux Foundation desde dez/2025 | Parcial | Especificação aberta; conteúdo de cada repo é do autor | Template próprio + link/referência | ✅ Padrão aberto — adotar como formato, escrever conteúdo próprio |
| [llms.txt](https://llmstxt.org/) | Índice Markdown de docs p/ LLMs no raiz do site; proposta comunitária, consumo inconsistente | Parcial | Proposta aberta, sem órgão formal | Gerar p/ a biblioteca + link | ✅ Padrão aberto — útil, sem garantia de consumo |
| [Agent Skills (agentskills.io)](https://agentskills.io/) | Especificação `SKILL.md` (instruções+scripts+recursos, progressive disclosure) | Sim | Apache-2.0 (código do repo da spec) e CC-BY-4.0 (documentação/spec, exige atribuição) | Referência + validador | ✅ Padrão aberto — Apache-2.0 (código) e CC-BY-4.0 (documentação) |
| [anthropics/skills](https://github.com/anthropics/skills) | Skills oficiais de referência (docx/pdf/pptx/xlsx, frontend-design, skill-creator, mcp-builder) | Parcial | Sem LICENSE na raiz; 18 das 19 skills têm LICENSE.txt Apache-2.0 na própria pasta (`doc-coauthoring` sem arquivo de licença) | Apenas link/referência e estudo | ⚠️ Parcial — Apache-2.0 por skill; conferir o LICENSE.txt da pasta antes de copiar |
| [morluto/rea](https://github.com/morluto/rea) | **Engenharia reversa para agentes (skill + MCP + CLI):** REA (Reverse Engineer Anything) permite ao agente inspecionar localmente um app, site, jogo ou binário e explicar como uma funcionalidade funciona, com evidências (funções, relações entre módulos, requisições de rede) e limites do exame, para construir uma versão própria no projeto. Cobre binários nativos, JS/Electron, sites, .NET, Android, firmware e atividade runtime/rede gravada; análise nativa pode usar Hopper/Ghidra/IDA/Kuna. É a ferramenta por trás da sinalização **REA** desta biblioteca | Sim | MIT no código do REA; material de terceiros mantém licenças próprias; ferramentas comerciais (IDA/Hopper/JEB) exigem licença própria; uso apenas lícito/autorizado | Instalar como MCP/CLI do agente (`npx rea-agents setup`, a partir de pasta confiável); catalogar como ferramenta, não vendorizar binários de terceiros | ✅ Código aberto — MIT (código REA); ⚠️ respeitar licenças de terceiros e autorização sobre o alvo analisado |
| [mattpocock/skills](https://github.com/mattpocock/skills) | **Skills de engenharia de software:** conjunto pequeno, adaptável e componível, direto do `.agents` do autor, contra falhas comuns de agentes — desalinhamento (sessões de *grilling*), verbosidade (linguagem ubíqua/glossário/ADRs), código que não funciona (TDD red-green-refactor, diagnóstico disciplinado de bugs) e arquitetura que vira “bola de lama” (módulos profundos, specs, tickets, triagem, code review em dois eixos) | Sim | MIT | Plugin do agente ou copiar skills com aviso MIT; rodar a skill de setup uma vez por repositório | ✅ Código aberto — MIT |
| [obra/superpowers](https://github.com/obra/superpowers) | **Metodologia completa de desenvolvimento com agentes:** framework de skills componíveis que impõe fluxo de trabalho — brainstorming/design antes de codar, plano em tarefas pequenas, git worktrees, desenvolvimento orientado a subagentes ou execução de plano, TDD red/green, code review e finalização de branch; skills disparam automaticamente | Sim | MIT | Plugin por harness/agente ou submodule/copiar com aviso MIT | ✅ Código aberto — MIT |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **Skill de inteligência de design UI/UX:** gera um design system sob medida para o projeto (padrão de landing, estilo, paleta, tipografia, efeitos, anti-padrões e checklist de entrega) a partir de regras de raciocínio por indústria, catálogo de estilos/paletas/pares tipográficos e padrões de página; funciona em vários agentes e stacks, em modo skill automática ou workflow/comando | Sim | MIT na versão básica deste repositório; versão Premium é separada/comercial | Instalar como skill/plugin/CLI no agente; catalogar em skills de design (uso principal também em frontend) | ✅ Código aberto — MIT (básico); **REA** apenas para a versão Premium, se um dia for estudada |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **Skill de direção de arte/frontend anti-genérico:** dá “gosto” ao agente para desenhar e construir sites, portfólios e dashboards a partir de briefing e assets — escolhe layout, escreve o texto (inclui guia de copywriting), inspeciona imagens/fontes/vídeos fornecidos e confere o resultado no navegador, em vez de entregar página padrão de IA | Sim | MIT | Instalar como skill (`design-taste-frontend`) ou pacote compacto apontando o agente ao `SKILL.md`; scripts pedem Node e navegador Chromium | ✅ Código aberto — MIT |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **Skill de vocabulário e revisão de design:** comandos para dirigir o agente com precisão (polish, bolder, quieter, layout, typeset, animate etc.), revisão `critique` por heurísticas de UX, `audit` de acessibilidade/performance/tema/responsivo e detector determinístico de “AI slop” (regras sem LLM), com modo live para variar elementos no navegador; mais forte iterando interfaces existentes | Sim | Apache-2.0 (com NOTICE) | Instalar skills no agente via CLI do projeto; detector também roda em CI/terminal e extensão de navegador | ✅ Código aberto — Apache-2.0 |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | **Skill de diagramas e visualização de arquitetura:** transforma ideia, plano, documento ou codebase em diagrama HTML interativo/editável e validado (10 tipos: arquitetura, sequência, fluxo, ER, timeline etc.), diagnóstico de arquitetura do repositório (acoplamento, ciclos, hotspots), walkthrough de PR, vídeo-story e páginas explicativas de uma página com fontes citadas | Sim | Apache-2.0 (há também `LICENSE-MIT`/`NOTICE` — conferir qual parte cada licença cobre antes de redistribuir) | Instalar como skill/plugin do agente; saídas HTML/SVG/Excalidraw/PPTX conforme o modo | ✅ Código aberto — Apache-2.0; ⚠️ conferir NOTICE/licenças por componente ao redistribuir |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Skills de práticas de engenharia/SDLC | Sim | MIT | Copiar com aviso | ✅ Código aberto — MIT |
| [VoltAgent/claude-code-skills](https://github.com/VoltAgent/claude-code-skills) | Catálogo 1000+ skills (ex-awesome-agent-skills; repo renomeado) de times oficiais e comunidade, multi-agente | Sim | MIT (lista) | Apenas link/índice; cada skill tem licença própria | ✅ Código aberto — MIT (lista); itens individuais verificar |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Lista + skills de workflows SaaS via Composio | Parcial | Apache-2.0 declarado no README, sem arquivo LICENSE na raiz; agrega skills de terceiros e promove a plataforma SaaS Composio (termos próprios) | Apenas link/referência | ⚠️ Apache-2.0 declarado no README, sem LICENSE; conferir origem/licença de cada skill |
| [Sagargupta16/awesome-skills](https://github.com/Sagargupta16/awesome-skills) | Lista curada e checada por CI (exige SKILL.md + licença + manutenção) | Sim | CC0-1.0 | Copiar/índice com proveniência | ✅ Código aberto — CC0-1.0 |
| [skillmatic-ai/awesome-agent-skills](https://github.com/skillmatic-ai/awesome-agent-skills) | Curadoria de recursos/skills p/ agentes | Sim | CC0-1.0 | Índice/link | ✅ Código aberto — CC0-1.0 |
| [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Regras `.cursorrules`/`.mdc` por stack; adaptar p/ AGENTS.md | Sim | CC0-1.0 | Copiar/adaptar livremente | ✅ Código aberto — CC0-1.0 |
| [prompts.chat](https://github.com/f/prompts.chat) | Biblioteca comunitária de prompts (ex-Awesome ChatGPT Prompts) | Sim | MIT (código/site) e CC0 1.0 (prompts/dados em domínio público) | Link; copiar só itens com licença clara | ✅ Código aberto — MIT (código) e CC0 (prompts) |
| [Fabric](https://github.com/danielmiessler/fabric) | Framework de prompts modulares (“patterns”) p/ tarefas | Sim | MIT | Pacote/link | ✅ Código aberto — MIT |
| [Official MCP Registry](https://registry.modelcontextprotocol.io/) | Registro oficial de metadados de MCP servers (preview; API-first, `server.json`) | Parcial | Serviço/registro; cada server tem licença própria | API/link; não hospeda código | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (usar via API oficial) |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Maior lista comunitária de MCP servers por categoria | Sim | MIT (lista); cada server listado tem licença própria | Índice/link | ✅ Código aberto — MIT (lista); ⚠️ auditar cada server (segurança/licença) antes de instalar |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Servers de referência (filesystem, git, fetch, memory etc.); exemplos, não produção | Sim | Apache-2.0 (código novo) / MIT (contribuições antigas) | Pacote/submodule com avisos | ✅ Código aberto — Apache-2.0/MIT |
| [Context7 (upstash/context7)](https://github.com/upstash/context7) | MCP que entrega docs atualizadas e versionadas de bibliotecas ao agente | Parcial | Server MIT; serviço hospedado com chave/limites | MCP/API oficial | ✅ Server MIT; **REA** p/ o serviço hospedado — usar API/MCP oficial, respeitar limites |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | MCP de automação de browser via accessibility tree | Sim | Apache-2.0 | Pacote MCP | ✅ Código aberto — Apache-2.0 |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | MCP oficial do GitHub (issues, PRs, Actions) | Sim | MIT; exige auth GitHub | Pacote/MCP remoto oficial | ✅ Código aberto — MIT |
| [Mcp-Brasil/mcp-brasil](https://github.com/Mcp-Brasil/mcp-brasil) | MCP p/ dezenas de APIs públicas brasileiras | Sim | MIT; algumas fontes exigem chave gratuita | Pacote MCP | ✅ Código aberto — MIT |
| [GitHub MCP Registry](https://github.com/mcp) / [Docker MCP Catalog](https://hub.docker.com/mcp) | Catálogos curados/containerizados de MCP servers | Não | Serviços de catálogo | Apenas link/instalação oficial | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | CLI `npx skills` que instala/atualiza Agent Skills (`SKILL.md`) de qualquer repo Git em 70+ agentes; skills.sh é o diretório de descoberta | Sim | MIT (CLI); cada skill instalada tem licença própria; telemetria anônima com opt-out `DISABLE_TELEMETRY=1` | `npx skills add <owner/repo>`; revisar cada skill antes de instalar | ✅ Código aberto — MIT (CLI); ⚠️ conferir licença/segurança de cada skill |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | MCP oficial do Chrome DevTools p/ agente controlar/inspecionar Chrome real: performance, console/rede, screenshots e debug | Sim | BSD-3-Clause (desde v1.17.0, dez/2026; antes Apache-2.0) | Config MCP `npx -y chrome-devtools-mcp@latest`; usar perfil sem contas/dados pessoais e `--no-usage-statistics` se quiser sem telemetria | ✅ Código aberto — BSD-3-Clause |
| [google/skills](https://github.com/google/skills) | Skills oficiais do Google p/ Google Cloud/Gemini (GKE, BigQuery, IAM, agentes), com plugins que combinam skills + MCP | Sim | Apache-2.0 | `npx skills add google/skills` só com as skills necessárias; revisar antes de instalar | ✅ Código aberto — Apache-2.0 |
| [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 177 skills científicas validadas (bioinformática, química, medicina, dados, 100+ bases) p/ agente assistente de pesquisa | Parcial | MIT no repositório; cada skill declara licença própria no `SKILL.md`, podendo diferir e ter termos extras | `npx skills add K-Dense-AI/scientific-agent-skills` só nas categorias usadas; revisar scripts antes | ⚠️ MIT no repo; conferir a licença de cada skill antes de usar/redistribuir |
| [vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop) | CLI, skill e MCP de computer use: agente observa e opera apps desktop pela árvore de acessibilidade do SO, sem screenshots/coordenadas | Sim | Apache-2.0 | `npm install -g agent-desktop`, skill via `npx skills add` ou MCP `agent-desktop mcp` (aceita `--read-only`); snapshots/clipboard podem conter dados privados | ✅ Código aberto — Apache-2.0 |
| [trailofbits/skills](https://github.com/trailofbits/skills) | Marketplace de skills de segurança (auditoria, CodeQL/Semgrep, fuzzing, contratos, supply chain) p/ agente revisar código com método | Sim | CC-BY-SA-4.0 (atribuição + share-alike; ferramentas externas têm licenças próprias) | Marketplace de plugins do agente, só os necessários; revisar scripts/hooks antes de usar | ✅ Aberto — CC-BY-SA-4.0 |
| [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | MCP local que indexa código, docs e infra num grafo persistente p/ o agente consultar símbolos, chamadas, dependências e impacto sem reler arquivos | Sim | MIT | Binário nativo com 17 ferramentas MCP ou CLI; revisar instalador/scripts antes de executar | ✅ Código aberto — MIT |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Scanner de segurança de skills/MCP antes de instalar: prompt injection, exfiltração, escalação, supply chain e tool poisoning, com score de risco | Sim | Apache-2.0 | CLI Python/Docker local, saída JSON/Markdown/SARIF p/ CI; `--no-llm` p/ varredura só estática, sem enviar arquivos a provedor | ✅ Código aberto — Apache-2.0 |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | Skill que faz o agente preferir a solução mais simples (YAGNI): reutilizar o que já existe antes de escrever código novo, contra over-engineering | Sim | MIT | Plugin do agente (`/plugin marketplace add DietrichGebert/ponytail`); revisar antes de instalar | ✅ Código aberto — MIT |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | Plugin local + MCP que mantém a saída de ferramentas fora da janela de contexto do agente (sandbox + busca SQLite FTS5), p/ sessões longas sem estourar tokens | Não | Elastic License 2.0 (ELv2, source-available): proibido oferecer como serviço hospedado/gerenciado a terceiros | Plugin/hooks/MCP do agente seguindo o `install.md` do repo; revisar antes de usar | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (ELv2) |

## 2. Boas práticas e infraestrutura para agentes/IA

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [LangGraph](https://github.com/langchain-ai/langgraph) | Orquestração de agentes com estado/checkpoints/human-in-the-loop | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [LangChain](https://github.com/langchain-ai/langchain) | Framework/ecossistema LLM | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [CrewAI](https://github.com/crewAIInc/crewAI) | Crews (papéis) + Flows orientados a eventos | Parcial | MIT; plataforma comercial à parte | Dependência | ✅ Código aberto — MIT (core) |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) | Agentes, handoffs, guardrails, sessões, tracing, MCP | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) | Sucessor de AutoGen/Semantic Kernel; workflows em grafo | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [AutoGen](https://github.com/microsoft/autogen) | Multiagente (legado) | Sim | MIT (código), CC-BY-4.0 (docs); **arquivado** | Só referência histórica | ✅ Código aberto — MIT, mas não iniciar projeto novo |
| [Google ADK](https://github.com/google/adk-python) | Agent Development Kit multi-linguagem | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Agentes tipados em Python | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Mastra](https://github.com/mastra-ai/mastra) | Framework TS de agentes/workflows/RAG | Parcial | Apache-2.0 fora das pastas `ee/`; `ee/` é source-available enterprise (produção só com acordo/chave, sem redistribuir) | Dependência evitando `ee/` | ⚠️ Parcial — Apache-2.0; evitar pastas `ee/` sem licença enterprise |
| [Vercel AI SDK](https://github.com/vercel/ai) | SDK TS p/ apps de IA/streaming/UI | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [smolagents](https://github.com/huggingface/smolagents) | Agentes minimalistas que escrevem código (HF) | Sim | Apache-2.0 (segundo comparativos) | Dependência | ✅ Código aberto — Apache-2.0 |
| [Agno](https://github.com/agno-agi/agno) | Framework de agentes/RAG/memória | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [LlamaIndex](https://github.com/run-llama/llama_index) | RAG/agentes sobre dados; parsing hospedado à parte | Parcial | MIT (lib); LlamaParse hospedado | Dependência | ✅ Código aberto — MIT (lib) |
| [Haystack](https://github.com/deepset-ai/haystack) | Pipelines RAG/agentes enterprise | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [RAGFlow](https://github.com/infiniflow/ragflow) | Motor RAG com entendimento de documentos | Sim | Apache-2.0 | Self-host/submodule | ✅ Código aberto — Apache-2.0 |
| [Dify](https://github.com/langgenius/dify) | Plataforma visual LLM/RAG/agentes | Parcial | Licença custom baseada em Apache-2.0 com restrições | Self-host após ler termos | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Mem0](https://github.com/mem0ai/mem0) | Camada de memória de longo prazo | Parcial | Apache-2.0 (lib); serviço gerenciado | Dependência/self-host | ✅ Código aberto — Apache-2.0 (lib) |
| [Letta](https://github.com/letta-ai/letta) | Agentes stateful com memória (ex-MemGPT) | Sim | Apache-2.0 | Dependência após conferir LICENSE | ✅ Código aberto — Apache-2.0 |
| [Langfuse](https://github.com/langfuse/langfuse) | Observabilidade/evals/prompt management self-host | Parcial | MIT (core open-core); pastas `ee/` sob licença enterprise comercial (uso real exige licença válida, sem redistribuir) | Self-host core | ⚠️ Parcial — MIT (core); evitar `ee/` sem licença enterprise |
| [promptfoo](https://github.com/promptfoo/promptfoo) | Testes/evals/red-teaming de prompts em CI | Parcial | MIT (repositório inteiro, CLI/biblioteca); edições Enterprise/On-Premise e Cloud são comerciais, com termos próprios | Dependência/CLI | ✅ MIT (repo); REA p/ Enterprise/Cloud comercial |
| [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) | Framework rigoroso de evals (UK AISI) | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Ragas](https://github.com/vibrantlabsai/ragas) / [DeepEval](https://github.com/confident-ai/deepeval) | Métricas/testes de RAG e LLM apps | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [Guardrails AI](https://github.com/guardrails-ai/guardrails) | Validadores de entrada/saída | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [NeMo Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Guardrails programáveis p/ conversação | Sim | Apache-2.0 | Dependência | ✅ Código aberto — Apache-2.0 |
| [github/spec-kit](https://github.com/github/spec-kit) | Toolkit oficial do GitHub p/ spec-driven development com agentes: constituição, spec, plano, tarefas e implementação em Markdown versionado | Sim | MIT | `uv tool install specify-cli` e `specify init`; revisar extensões comunitárias antes de instalar | ✅ Código aberto — MIT |
| [a2aproject/A2A](https://github.com/a2aproject/A2A) | Protocolo Agent2Agent (Linux Foundation): agentes de frameworks diferentes se descobrem via Agent Cards e colaboram; complementa o MCP | Sim | Apache-2.0 | SDKs oficiais (Python/JS/Go/Java/.NET/Rust); tratar agente externo como não confiável | ✅ Código aberto — Apache-2.0 |
| [e2b-dev/E2B](https://github.com/e2b-dev/e2b) | Sandboxes isolados (microVMs) p/ agente executar código gerado com segurança, com code interpreter e desktop | Parcial | Apache-2.0 (SDKs/runtime, self-hostável); nuvem hospedada é serviço pago com termos próprios | `pip install e2b`/`npm i e2b` com chave própria ou self-host; nunca embutir a chave em código/repo | ✅ Código aberto — Apache-2.0 (SDK/runtime); REA p/ a nuvem comercial |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Converte codebase + docs/PDFs em grafo de conhecimento consultável localmente (AST via tree-sitter, sem vector store): contexto estrutural reutilizável p/ agentes, com skill/MCP | Parcial | Apache-2.0 declarada no `pyproject.toml`/LICENSE; o pacote também distribui um `LICENSE-MIT` sem escopo explícito por arquivo | `uv tool install graphifyy && graphify install` (PyPI com “yy”); revisar antes de usar | ⚠️ Tratar como Apache-2.0; conferir o escopo do `LICENSE-MIT` adicional antes de redistribuir |
| [ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui) | Protocolo aberto de eventos agente↔interface (streaming, tool calls, estado compartilhado, aprovação humana); complementa MCP (ferramentas) e A2A (agente↔agente) | Sim | MIT | SDKs TypeScript/Python/.NET ou integração com LangGraph/CrewAI/ADK/Mastra; autenticação fica com a aplicação | ✅ Código aberto — MIT |
| [getzep/graphiti](https://github.com/getzep/graphiti) | Memória de agente em grafo temporal: fatos com janela de validade e proveniência, busca semântica/palavra-chave/grafo | Parcial | Apache-2.0 (framework); Zep gerenciado e backend de grafo/LLM escolhidos têm termos próprios | `pip install graphiti-core` com banco de grafo, LLM e embedder próprios; MCP/REST de referência no repo | ✅ Framework Apache-2.0; REA p/ o Zep gerenciado |
| [opensandbox-group/OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Sandbox auto-hospedado p/ agentes executarem código, comandos, navegador e desktop isolados, sobre Docker ou Kubernetes, com credenciais fora do workload | Sim | Apache-2.0 (código) | Servidor `uvx opensandbox-server`, SDKs e MCP; fixar versão/digest das imagens | ✅ Código aberto — Apache-2.0 |
| [mirabase/mirabase](https://github.com/mirabase/mirabase) | Memória/contexto versionado p/ agentes (nicho promissor, dez/2026): compila arquivos e memória de longo prazo num pacote de contexto citado e com orçamento de tokens por tarefa | Sim | Apache-2.0 | `npx @mirabase/mcp install` p/ clientes MCP ou SDKs TS/Python/Go; self-host possível | ✅ Código aberto — Apache-2.0 |

## 3. Frontend

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [shadcn/ui](https://ui.shadcn.com/) | Componentes React+Tailwind copiados p/ o projeto via CLI/registry; MCP e llms.txt citados | Sim | MIT | CLI copia código com aviso; registry | ✅ Código aberto — MIT |
| [Tailwind CSS](https://tailwindcss.com/) | CSS utility-first, tokens via CSS vars | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Radix UI](https://www.radix-ui.com/) | Primitivas acessíveis sem estilo | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Material UI (MUI)](https://mui.com/) | Material Design em React; MUI X avançado pago | Parcial | MIT core; MUI X Pro/Premium comercial | Dependência core | ✅ MIT core; **REA** p/ MUI X pago |
| [Ant Design](https://ant.design/) | Componentes enterprise/dados densos | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Mantine](https://mantine.dev/) | 100+ componentes + hooks/forms/charts | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Chakra UI](https://chakra-ui.com/) | Componentes acessíveis com tokens; blocos Pro pagos | Parcial | MIT core | Dependência core | ✅ MIT core; **REA** p/ Pro |
| [Vuetify](https://vuetifyjs.com/) | Material p/ Vue | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [PrimeVue](https://primevue.org/) / PrimeReact | Suítes grandes Vue/React | Parcial | Versões novas sob PrimeUI Community/Commercial (não MIT) | Só com licença conferida | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Magic UI](https://magicui.design/) | Componentes animados p/ landing (registry shadcn) | Parcial | MIT (free); Pro comercial | CLI/registry com aviso MIT | ✅ MIT (free); **REA** p/ Pro |
| [React Bits](https://reactbits.dev/) | Componentes/backgrounds/texto animados | Parcial | MIT + Commons Clause: usar em app sim, vender/redistribuir componentes não | Instalar em projeto; não redistribuir como biblioteca | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (restrição de redistribuição) |
| [Aceternity UI](https://ui.aceternity.com/) | Componentes/blocks/templates de landing | Não | Sem repo OSS; termos próprios, Pro pago, sem redistribuir fonte | Link/inspiração ou licença paga | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Tailwind Plus](https://tailwindcss.com/plus) | Blocks/templates oficiais Tailwind (ex-Tailwind UI) | Não | Licença comercial | Licença paga; inspiração | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Bootstrap](https://getbootstrap.com/) | Framework CSS/componentes clássico | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [daisyUI](https://daisyui.com/) | Componentes sobre Tailwind | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Storybook](https://storybook.js.org/) | Workshop/docs/testes de componentes (ver cat. 9) | Sim | MIT | Dependência dev | ✅ Código aberto — MIT |
| [TanStack Table/Query](https://tanstack.com/) | Tabelas e data-fetching headless | Sim | MIT nos dois pacotes (TanStack/table e TanStack/query) | Dependência | ✅ Código aberto — MIT |
| [Recharts](https://recharts.org/) | Gráficos React (base dos charts do shadcn) | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Base UI](https://base-ui.com) | Primitivos React sem estilo e acessíveis (dialog, menu, combobox, toast), dos criadores de Radix/Floating UI/MUI; base p/ design system próprio | Sim | MIT | `npm i @base-ui/react`; estilizar com Tailwind/CSS | ✅ Código aberto — MIT |
| [meta/astryx](https://github.com/meta/astryx) | Design system React da Meta em beta: 150+ componentes acessíveis, temas por CSS vars, templates e CLI/docs pensados p/ agentes | Sim | MIT (beta: API pode mudar) | `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex` + CLI `init` (React 19+); fixar versão | ✅ Código aberto — MIT (beta) |
| [shoelace-style/webawesome](https://github.com/shoelace-style/webawesome) | Sucessor do Shoelace: componentes Web Components (Lit) agnósticos de framework, com temas/utilitários CSS | Parcial | Core MIT; componentes/temas Pro sob licença comercial separada, sem redistribuir assets Pro a não-assinantes | `npm install @awesome.me/webawesome` ou CDN, só o Core | ⚠️ Parcial — Core MIT; Pro só com assinatura/licença comercial |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) | React Aria: primitivas React sem estilo (50+) com acessibilidade WAI-ARIA, i18n 30+ idiomas, RTL e calendários — base enterprise p/ design system próprio | Sim | Apache-2.0 | `npm install react-aria-components` e estilizar com CSS/Tailwind | ✅ Código aberto — Apache-2.0 |
| [nuxt/ui](https://github.com/nuxt/ui) | Componentes Vue/Nuxt acessíveis e tipados sobre Reka UI + Tailwind CSS; módulo Nuxt ou plugin Vite em Vue puro | Sim | MIT | `npm install @nuxt/ui tailwindcss` + módulo Nuxt ou plugin Vite | ✅ Código aberto — MIT |
| [skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton) | Design system sobre Tailwind CSS, Svelte-first (pacotes Svelte/React) com temas geráveis; alternativa de stack ao React/shadcn | Sim | MIT (biblioteca; templates/sponsorship com termos próprios) | `npm install @skeletonlabs/skeleton` + pacote da stack (Svelte ou React) | ✅ Código aberto — MIT (biblioteca) |
| [chakra-ui/ark](https://github.com/chakra-ui/ark) | Ark UI: 45+ componentes headless acessíveis com a mesma API em React, Vue, Solid e Svelte (máquinas de estado Zag.js) — design system multi-framework, alternativa ao Radix só-React | Sim | MIT | `npm install @ark-ui/react` (ou `/vue`, `/solid`, `/svelte`) e estilizar com CSS/Tailwind | ✅ Código aberto — MIT |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | Stack frontend p/ agentes e UI generativa em React (chat, copiloto embutido, componentes gerados pelo agente); dos criadores do protocolo AG-UI | Sim | MIT | Pacotes `@copilotkit/*` no app React/Next ligados ao backend do agente via AG-UI | ✅ Código aberto — MIT |

## 4. Efeitos de página e animação web

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [Motion](https://motion.dev/) | Animação React/JS/Vue (ex-Framer Motion), springs/scroll/layout | Parcial | MIT; Motion+ pago opcional | Dependência | ✅ Código aberto — MIT |
| [GSAP](https://gsap.com/) | Timelines, ScrollTrigger, SplitText, MorphSVG etc. | Não | Licença própria gratuita incl. comercial; não é OSS; limites anti-concorrência Webflow | Dependência instalada pelo usuário; **não vendorizar fonte** | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Three.js](https://threejs.org/) + [exemplos](https://threejs.org/examples/) | WebGL/3D, shaders, pós-processamento | Sim | MIT (assets de exemplos podem variar) | Dependência; copiar exemplos com aviso, não assets sem checar | ✅ Código aberto — MIT |
| [React Three Fiber + drei](https://github.com/pmndrs/react-three-fiber) | Three.js declarativo em React | Sim | MIT no React Three Fiber e no drei | Dependência | ✅ Código aberto — MIT |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scroll leve | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Anime.js](https://animejs.com/) | Engine de animação JS leve, timelines/SVG | Parcial | MIT (editor pode ter licença separada) | Dependência | ✅ Código aberto — MIT |
| [Codrops](https://tympanus.net/codrops/) | Tutoriais/demos de scroll, hover, WebGL, transições, tipografia | Parcial | Demos de código MIT (página de licenciamento); freebies de design não redistribuíveis; alguns repos antigos sem LICENSE | Copiar demo com atribuição MIT; preferir repo com LICENSE | ✅ Demos MIT com atribuição; ⚠️ checar cada repo |
| [Shadertoy](https://www.shadertoy.com/) | Galeria de fragment shaders (noise, SDF, pós-FX) | Não | Padrão CC BY-NC-SA 3.0 salvo declaração do autor | Inspiração; só usar shader com licença permissiva declarada | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [CodePen](https://codepen.io/) | Pens/experimentos CSS/JS/canvas | Não | Licença por pen/autor | Inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Vanta.js](https://github.com/tengbao/vanta) | Backgrounds WebGL animados prontos | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [tsParticles](https://github.com/tsparticles/tsparticles) | Partículas/confetti em canvas | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Animate.css](https://animate.style/) | Animações CSS prontas | Parcial | Hippocratic-2.1 segundo comparativo (não é MIT) | Dependência após ler termos | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [AutoAnimate](https://auto-animate.formkit.com/) | Animação automática de DOM | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [React Spring](https://www.react-spring.dev/) | Física/spring em React | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [AOS](https://github.com/michalsnik/aos) | Reveal on scroll simples | Sim | MIT (segundo guias) | Dependência | ✅ Código aberto — MIT |
| [Barba.js](https://barba.js.org/) | Transições de página | Sim | MIT (repo oficial barbajs/barba) | Dependência | ✅ Código aberto — MIT |
| [Lygia](https://github.com/patriciogonzalezvivo/lygia) | Biblioteca de funções shader reutilizáveis | Não | Prosperity Public License 3.0.0 (source-available): uso não comercial gratuito; uso comercial só em trial de 30 dias, fora disso exige licença comercial do autor | Copiar função com licença | REA — verificar licença/uso antes de integrar; não copiar sem permissão (uso comercial restrito) |
| [GSAP Demos/Showcase](https://gsap.com/demos/) | Catálogo oficial de efeitos GSAP | Não | Conteúdo do site; código dos demos sujeito aos termos GSAP | Inspiração/link + dependência GSAP | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Paper Shaders](https://shaders.paper.design/) | Shaders de canvas zero-dependência prontos (mesh gradient, grain, dithering, liquid metal, god rays) p/ fundos animados sem escrever GLSL | Sim | Apache-2.0 nas versões atuais (antigas ≤0.0.47 eram PolyForm Shield) | `npm i @paper-design/shaders-react` ou vanilla; fixar versão exata (0.0.x) | ✅ Código aberto — Apache-2.0 (versões atuais) |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | Renderer 2D WebGL/WebGPU consolidado p/ animação e cenas interativas densas (sprites, partículas, filtros, máscaras, texto) além do DOM | Sim | MIT | `npm install pixi.js` | ✅ Código aberto — MIT |
| [UXCentury/open-bone](https://github.com/UXCentury/open-bone) | Animação esquelética 2D aberta (rigging tipo Spine + state machines tipo Rive) com editor, runtimes web/nativos e servidor MCP p/ o agente animar; nicho promissor, ainda jovem | Sim | MIT em todo o repositório (editor, runtime e MCP); arte/sons dos exemplos têm licenças próprias de terceiros | `npm install @openbone/player`; MCP `npx -y @openbone/mcp` revisando antes; não reutilizar assets de exemplo sem conferir | ✅ Código aberto — MIT |
| [processing/p5.js](https://github.com/processing/p5.js) | Creative coding no navegador (sketch setup/draw, canvas 2D/WebGL): arte generativa, visualizações e fundos interativos fora do padrão Three.js | Sim | LGPL-2.1 (biblioteca); Reference/Examples CC BY-NC-SA 4.0 — não copiar exemplos sem checar | `npm i p5` em modo instância ou CDN; agente escreve o sketch | ✅ Código aberto — LGPL-2.1 |
| [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | Componentes criativos em canvas (fluido, vidro, glitch, ASCII) sobre HTML real interativo, builds WebGL/WebGPU p/ React, Vue, Svelte e vanilla | Parcial | MIT + Commons Clause: usar em produto próprio sim; vender/redistribuir os componentes não | Registry compatível com shadcn (copy-paste); efeitos plenos pedem Chrome recente, com fallback | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (Commons Clause) |
| [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | Engine 3D completa p/ web (WebGL2/WebGPU, física, GUI, XR, Gaussian splats), mantida pela Microsoft — contraponto “engine pronta” ao Three.js | Sim | Apache-2.0 | `npm install @babylonjs/core`; cena/câmera/luzes em TypeScript num canvas | ✅ Código aberto — Apache-2.0 |
| [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | Animação interativa com máquinas de estado e data binding em arquivos `.riv` leves: a lógica de interação vai dentro do arquivo, estilo diferente de GSAP/Motion/Lottie | Parcial | Runtime web MIT; Editor/CLI são produtos fechados da Rive e export gratuito leva splash (sem splash só em plano pago) | Carregar o `.riv` com o runtime web/React e ligar inputs da máquina de estado aos eventos da página | ⚠️ Runtime MIT; autoria/export dependem do produto fechado — conferir plano antes de publicar |

## 5. Efeitos de vídeo e motion

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [HyperFrames](https://github.com/heygen-com/hyperframes) | HTML/CSS/JS → MP4 determinístico, pensado p/ agentes, com skills próprias; roda local, sem conta e sem custo; site oficial: https://hyperframes.heygen.com/ (atenção: hyperframes.net é um Studio hospedado separado, pago por créditos — não é esta biblioteca) | Sim | Apache-2.0 (Studio Pro pago à parte) | CLI `npx hyperframes` ou skills `npx skills add heygen-com/hyperframes` | ✅ Código aberto — Apache-2.0 |
| [Motion Canvas](https://motioncanvas.io/) | Animação explicativa TS com editor/preview | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Revideo](https://github.com/midrender/revideo) | Engine de vídeo TS (fork Motion Canvas) com render headless | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Manim](https://www.manim.community/) | Vídeos de matemática/diagramas em Python | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [MoviePy](https://github.com/Zulko/moviepy) | Edição/composição de vídeo em Python | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [Editly](https://github.com/mifi/editly) | Montagem declarativa JSON5 sobre FFmpeg | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [FFmpeg](https://ffmpeg.org/) | Corte, encode, legendas burn-in, filtros | Sim | LGPL-2.1+; GPL se build com partes GPL | Binário/dependência; atenção ao build | ✅ Código aberto — LGPL/GPL conforme build (copyleft) |
| [Remotion](https://www.remotion.dev/) | Vídeo programático em React, maior ecossistema | Não | Remotion License source-available: grátis indivíduo/empresa ≤3 pessoas; acima Company License paga | Dependência só com elegibilidade/licença | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Remocn](https://remocn.dev/) | Componentes/templates p/ Remotion | Parcial | MIT, mas exige Remotion (licença acima) | Registry shadcn | ✅ MIT; ⚠️ licença do Remotion continua valendo |
| [Lottie (lottie-web)](https://github.com/airbnb/lottie-web) | Player de animações After Effects em JSON | Sim | MIT (player); animações têm licença própria | Dependência + assets licenciados | ✅ Código aberto — MIT (player) |
| [LottieFiles](https://lottiefiles.com/) | Biblioteca de animações Lottie free/premium | Não | Lottie Simple License nos free; premium pago; checar cada item | Download/API conforme licença do item | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Transcrição local + timestamps p/ legendas | Sim | MIT | Binário/dependência | ✅ Código aberto — MIT |
| [OpenCut](https://github.com/OpenCut-app/editor) | Editor de vídeo open source (reescrita em curso) | Sim | MIT | Self-host/referência | ✅ Código aberto — MIT |
| [LosslessCut](https://github.com/mifi/lossless-cut) | Corte sem perda via FFmpeg (GUI) | Sim | GPL-2.0 | Ferramenta, não embutir sem copyleft | ✅ Código aberto — GPL-2.0 |
| [Shotstack](https://shotstack.io/) / [Creatomate](https://creatomate.com/) / JSON2Video | APIs hospedadas de renderização de vídeo | Não | SaaS pago por uso | API oficial | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [OpenFilm](https://github.com/openfilm/openfilm) | Transforma agente de código em agente de vídeo: filme como pasta HTML/CSS/JS editável por agente e humano, com timeline/canvas e exportação | Sim | MIT (nome/logo são marcas; assets de terceiros mantêm licenças próprias) | Skill do agente, plugin, MCP ou app desktop (Node 22.2+ e ffmpeg); revisar antes de usar | ✅ Código aberto — MIT |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Sistema de produção de vídeo dirigido por agente de código: pesquisa, roteiro, assets, edição, legenda e render final a partir de prompt | Sim | AGPL-3.0 (copyleft de rede: serviço hospedado modificado exige abrir o código); provedores pagos opcionais de imagem/vídeo/voz têm termos próprios | Clonar e operar via agente de código local (Python/FFmpeg/Node); revisar pipeline e chaves antes de usar | ✅ Código aberto — AGPL-3.0 |
| [Vanilagy/mediabunny](https://github.com/Vanilagy/mediabunny) | Toolkit TypeScript zero-dependência p/ ler/escrever/converter vídeo e áudio no navegador via WebCodecs (MP4/WebM/MKV/HLS), sem servidor nem FFmpeg.wasm | Sim | MPL-2.0 (copyleft por arquivo; uso comercial/fechado ok) | `npm install mediabunny`; CanvasSource grava canvas em MP4; servidor via `@mediabunny/server` | ✅ Código aberto — MPL-2.0 |
| [getopenscreen/openscreen](https://github.com/getopenscreen/openscreen) | Gravador de tela que vira vídeo demo de produto: zoom automático no cursor, webcam PiP, legendas on-device e edição por transcrição | Sim | MIT | App desktop; p/ agentes, CLI headless, MCP e skill `openscreen-demo` (formato ainda pode mudar) | ✅ Código aberto — MIT |
| [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | Skill de motion design: o agente de código dirige filme curto de lançamento/explainer (roteiro, animação, corte na música, checagem do export) e entrega vídeo + código editável | Parcial | Código MIT; catálogo de sons/músicas só linka gravações de terceiros, cada uma com termos e créditos próprios | `npx skills add Leonxlnx/cinetic --skill cinetic-studio` (revisar a skill; render local pede Python 3.10+ e FFmpeg) | ⚠️ Código MIT; conferir licença/crédito de cada áudio antes de publicar |

## 6. Bancos de mídia e assets

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [Kenney](https://kenney.nl/) | 2D/3D/UI/áudio/fontes p/ jogos e protótipos | Sim | CC0 | Copiar assets livremente | ✅ Código aberto — CC0 |
| [Poly Haven](https://polyhaven.com/) | HDRI, texturas PBR, modelos 3D | Sim | CC0 | Copiar assets | ✅ Código aberto — CC0 |
| [ambientCG](https://ambientcg.com/) | Materiais PBR, HDRI, modelos | Sim | CC0 | Copiar assets | ✅ Código aberto — CC0 |
| [Quaternius](https://quaternius.com/) | Kits 3D low-poly | Parcial | Por kit: CC0 ou QAL v1.0 (Quaternius Asset License) — uso comercial sem crédito; QAL proíbe redistribuir/revender os assets isolados | Copiar após checar pack | ⚠️ Verificar a licença de cada kit (CC0 × QAL) antes de redistribuir |
| [Lucide](https://lucide.dev/) | Ícones outline (padrão shadcn) | Sim | ISC; ícones derivados do Feather MIT | Pacote | ✅ Código aberto — ISC/MIT |
| [Tabler Icons](https://tabler.io/icons) | Maior set outline MIT | Sim | MIT | Pacote | ✅ Código aberto — MIT |
| [Heroicons](https://heroicons.com/) | Ícones Tailwind Labs | Sim | MIT | Pacote | ✅ Código aberto — MIT |
| [Phosphor Icons](https://phosphoricons.com/) | Ícones em 6 pesos | Sim | MIT | Pacote | ✅ Código aberto — MIT |
| [Material Symbols](https://fonts.google.com/icons) | Ícones Google | Sim | Apache-2.0 | Pacote/fonte | ✅ Código aberto — Apache-2.0 |
| [Simple Icons](https://simpleicons.org/) | Logos de marcas (uso só referencial, trademark dos donos) | Sim | CC0 (ícones); marcas são dos titulares | Pacote com cautela de marca | ✅ CC0; ⚠️ não implicar endosso |
| [Google Fonts](https://fonts.google.com/) | Famílias tipográficas web | Sim | Maioria SIL OFL 1.1; algumas Apache/UFL | Self-host/embed; checar família | ✅ Código aberto — OFL (maioria) |
| [Fontsource](https://fontsource.org/) | Fontes abertas como pacotes npm p/ self-host | Sim | Licença da fonte (OFL/Apache); tooling MIT | Dependência | ✅ Código aberto — por fonte |
| [Unsplash](https://unsplash.com/) | Fotos stock | Não | Unsplash License: uso comercial sem crédito; sem compilar serviço concorrente; pessoas/marcas não cobertas; Unsplash+ pago | API/link; baixar item a item | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Pexels](https://www.pexels.com/) | Fotos/vídeos stock | Não | Pexels License: comercial sem crédito; sem venda standalone/redistribuir em stock | API/link item a item | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Pixabay](https://pixabay.com/) | Fotos/vídeos/áudio stock | Não | Pixabay Content License (pré-2019: CC0); sem standalone | API/link item a item | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Openverse](https://openverse.org/) | Busca de mídia CC/domínio público + API | Parcial | Licença Creative Commons ou domínio público por obra (inclui variantes NC/ND); o Openverse não garante a exatidão — conferir na fonte | API filtrando licença | ⚠️ Verificar cada obra; preferir CC0/CC BY e conferir na fonte |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Mídia livre histórica/científica + API | Parcial | Somente licenças livres ou domínio público, por arquivo (CC BY/CC BY-SA/CC0 etc., sem NC/ND); atribuição/share-alike conforme o arquivo | API/download com atribuição quando exigida | ⚠️ Verificar cada arquivo (atribuição/share-alike) |
| [unDraw](https://undraw.co/) | Ilustrações recoloríveis | Não | Licença própria: comercial sem crédito; sem redistribuir como biblioteca; automação pode ser restrita | Download manual item a item | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Storyset](https://storyset.com/) | Ilustrações editáveis/animáveis | Não | Free com atribuição; remover crédito = pago (Freepik) | Download com crédito ou licença paga | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Open Peeps / Humaaans](https://www.openpeeps.com/) | Personagens ilustrados combináveis | Sim | CC0 | Copiar assets | ✅ Código aberto — CC0 |
| [Freesound](https://freesound.org/) | SFX/ambiences | Parcial | Por som: CC0, CC BY 4.0 ou CC BY-NC 4.0 (legado: Sampling+); NC veda uso comercial | Filtrar CC0/CC BY; conta p/ baixar | ⚠️ Verificar cada som; evitar NC/Sampling+ em uso comercial |
| [OpenGameArt](https://opengameart.org/) | Arte/áudio/música p/ jogos | Parcial | Por item: CC0, OGA-BY, CC-BY, CC-BY-SA ou GPL — todas permitem uso comercial; crédito e copyleft conforme o item | Filtrar licença | ⚠️ Verificar cada item (crédito/copyleft) |
| [Iconify](https://github.com/iconify/iconify) | Framework unificado de ícones SVG: 200+ conjuntos/~300 mil ícones numa sintaxe só, com componentes React/Vue/Svelte e web component | Parcial | Código MIT; a licença não cobre os ícones — cada conjunto tem a sua (MIT/Apache-2.0/CC BY etc.) | Dependência/componente ou API; registrar a licença do conjunto usado | ⚠️ MIT no código; licença varia por conjunto de ícones — conferir antes de usar, inclusive atribuição |
| [Fontshare](https://www.fontshare.com/) | Banco de fontes da Indian Type Foundry com famílias variáveis de personalidade forte; alternativa de tipografia ao Google Fonts p/ fugir do visual padrão | Parcial | Varia por família: “Open Source” sob SIL OFL; “Closed Source” sob ITF Free Font License (uso comercial e self-host ok; proibido modificar, redistribuir o arquivo ou oferecer como fonte selecionável a terceiros) | Baixar a família ou usar API/@font-face com self-host no projeto próprio | ⚠️ Licença varia por família (SIL OFL × ITF FFL) — conferir o selo da família antes de usar/redistribuir |
| [dicebear/dicebear](https://github.com/dicebear/dicebear) | Avatares SVG determinísticos por seed em 69 estilos (22 animados) p/ placeholder de usuário/personagem, com MCP oficial | Parcial | Código MIT; estilos por artista (maioria CC0, alguns CC BY 4.0 ou termos próprios); API hospedada só p/ uso não comercial | Biblioteca local JS/Python/etc. ou CLI; em produto comercial não usar a API hospedada | ⚠️ MIT no código; conferir a licença do estilo escolhido |
| [Smithsonian Open Access](https://www.si.edu/openaccess/faq) | Milhões de itens de museus em imagens 2D e modelos 3D (glTF/GLB/OBJ): assets reais, históricos e científicos fora do banco de stock | Parcial | Só itens com selo CC0 são livres (inclusive comercial); sem selo, condições próprias sem uso comercial sem permissão; marcas/privacidade ficam fora do CC0 | Busca, API pública, IIIF e dados JSON; filtrar pelo selo CC0 item a item | ⚠️ Conferir o selo CC0 de cada item antes de usar |

## 7. IA generativa aplicada a projetos

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Workflows node-based imagem/vídeo/áudio local | Sim | GPL-3.0 (app); pesos têm licença própria | Self-host; workflows como JSON próprio | ✅ Código aberto — GPL-3.0 (copyleft) |
| [InvokeAI](https://github.com/invoke-ai/InvokeAI) | UI local de geração de imagem | Sim | Apache-2.0 | Self-host | ✅ Código aberto — Apache-2.0 |
| [AUTOMATIC1111 SD WebUI](https://github.com/AUTOMATIC1111/stable-diffusion-webui) | UI clássica Stable Diffusion | Sim | AGPL-3.0; manutenção a confirmar | Self-host | ✅ Código aberto — AGPL-3.0 |
| [Hugging Face Diffusers](https://github.com/huggingface/diffusers) | Biblioteca Python de modelos de difusão | Sim | Apache-2.0 (lib); pesos variam | Dependência | ✅ Código aberto — Apache-2.0 |
| [FLUX.1 schnell](https://github.com/black-forest-labs/flux) | Texto→imagem rápido | Sim | Apache-2.0 (pesos schnell) | Pesos via HF/ComfyUI | ✅ Código aberto — Apache-2.0 |
| FLUX.1/2 [dev] (Black Forest Labs) | Texto→imagem de maior qualidade | Não | Licença não comercial dos pesos | Só uso não comercial ou licença paga | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| SDXL (Stability AI) | Texto→imagem, ecossistema enorme de fine-tunes | Parcial | Pesos sob CreativeML Open RAIL++-M (2023): uso comercial e hospedagem permitidos, sem teto de receita; restrições de uso (Attachment A) devem ser repassadas; saídas sem reivindicação da Stability | Pesos via HF/ComfyUI | ⚠️ Pesos abertos com restrições de uso — repassar o Attachment A ao redistribuir/hospedar |
| Stable Diffusion 3.5 | Texto→imagem | Não | Stability Community License: grátis comercial abaixo de limite de receita; acima, pago | Pesos após registro/termos | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Wan 2.1/2.2](https://github.com/Wan-Video/Wan2.1) | Texto/imagem→vídeo aberto | Sim | Apache-2.0 | Pesos/ComfyUI | ✅ Código aberto — Apache-2.0 |
| [CogVideoX](https://github.com/zai-org/CogVideo) / [LTX-Video](https://github.com/Lightricks/LTX-Video) | Vídeo generativo aberto | Sim | Apache-2.0 (conferir versão/pesos) | Pesos/ComfyUI | ✅ Código aberto — Apache-2.0 |
| HunyuanVideo (Tencent) | Vídeo generativo | Não | Tencent Hunyuan Community License | Só conforme termos | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Whisper](https://github.com/openai/whisper) | Speech-to-text multilíngue | Sim | MIT (código e pesos) | Dependência | ✅ Código aberto — MIT |
| [Kokoro](https://github.com/hexgrad/kokoro) | TTS leve e natural | Sim | Apache-2.0 | Dependência/pesos | ✅ Código aberto — Apache-2.0 |
| [Piper](https://github.com/rhasspy/piper) | TTS offline leve | Parcial | Engine MIT; vozes sob a licença do dataset de cada voz (MODEL_CARD) — varia de CC0 a NC/restrita | Conferir voz escolhida | ⚠️ Engine MIT; verificar a licença de cada voz antes de uso comercial/redistribuição |
| [Bark](https://github.com/suno-ai/bark) | Áudio generativo (fala/efeitos) | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| MusicGen/AudioCraft (Meta) | Texto→música/efeitos | Parcial | Código MIT; **pesos CC-BY-NC** (não comercial) | Só não comercial nos pesos | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [rembg](https://github.com/danielgatis/rembg) | Remoção de fundo | Sim | MIT (modelos Apache/MIT conforme) | Dependência/CLI | ✅ Código aberto — MIT |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | Upscaling imagem/vídeo | Sim | BSD-3-Clause | Dependência/pesos | ✅ Código aberto — BSD-3-Clause |
| [GFPGAN](https://github.com/TencentARC/GFPGAN) | Restauração de rostos | Sim | Apache-2.0 (exceto tqdm, MIT/MPL-2.0) | Conferir LICENSE/pesos | ✅ Código aberto — Apache-2.0 |
| Midjourney / Runway / ElevenLabs / Suno (referência) | Geração imagem/vídeo/voz/música hospedada | Não | Proprietário/SaaS, termos e direitos de saída variam | API oficial ou só referência | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | TTS multilíngue (inclui português) com clonagem de voz, desenho de voz por descrição e controle por instrução; variantes 0.6B/1.7B | Sim | Apache-2.0 (código e pesos) | Pacote `qwen-tts` ou vLLM; pesos via Hugging Face/ModelScope | ✅ Código aberto — Apache-2.0; clonagem de voz exige consentimento do titular |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Modelo local de geração de música completa (letra + estilo, 50+ idiomas, até 10 min) em hardware de consumo; trilha/tema p/ vídeo de produto | Sim | MIT no código e no checkpoint oficial `ACE-Music/Ace-Step1.5` (model card declara uso comercial das músicas geradas); LMs derivam de Qwen3 — conferir o componente escolhido | CLI/API/Gradio do repo ou pesos via Hugging Face | ✅ Código aberto — MIT (código e pesos) |
| [Magenta RealTime 3](https://hf.co/google/magenta-realtime-3) | Acompanhamento musical ao vivo no dispositivo (Google DeepMind): baixo/bateria guiados por áudio de entrada + prompt de estilo, estéreo 48 kHz | Sim | Código Apache-2.0, pesos CC BY 4.0 (atribuição); não gerar conteúdo que infrinja direitos de terceiros | Repo magenta-realtime (Python/C++/MLX) + pesos via Hugging Face; tempo real pede Mac Pro/Max recente | ✅ Código aberto — Apache-2.0 (código) e CC BY 4.0 (pesos) |
| [Tongyi-MAI/Z-Image](https://github.com/Tongyi-MAI/Z-Image) | Modelo de imagem 6B destilado (Z-Image-Turbo, 8 passos) que roda em GPU de 16 GB: geração rápida/local com bom texto em imagem | Sim | Apache-2.0 no código e nos pesos do Turbo (conferir o checkpoint exato) | Diffusers `ZImagePipeline`, ComfyUI ou inferência do repo; pesos no Hugging Face | ✅ Código aberto — Apache-2.0 (código e pesos Turbo) |
| [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | VoxCPM2: modelo TTS multilíngue (30 idiomas, incl. português) com design de voz por descrição e clonagem de clipe curto, áudio 48 kHz local (~8 GB VRAM) | Sim | Apache-2.0 no código e nos pesos do checkpoint `openbmb/VoxCPM2` (uso comercial permitido) | `pip install voxcpm` ou API compatível com OpenAI; conferir o checkpoint exato | ✅ Código aberto — Apache-2.0 (código e pesos) |
| [microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | Modelo que gera asset 3D texturizado com materiais PBR (GLB) a partir de uma imagem: props p/ jogos e cenas web | Sim | MIT no código e nos pesos `microsoft/TRELLIS.2-4B`; dependências de renderização (nvdiffrast/nvdiffrec) têm licenças próprias; Linux + GPU NVIDIA ≥24 GB | Pipeline Python exportando GLB ou workflow no ComfyUI | ✅ Código aberto — MIT (código e pesos) |

## 8. Dados e APIs

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [public-apis/public-apis](https://github.com/public-apis/public-apis) | Catálogo gigante de APIs públicas (auth/HTTPS/CORS) | Sim | MIT (lista); APIs individuais variam | Índice/link | ✅ Código aberto — MIT (lista) |
| [BrasilAPI](https://brasilapi.com.br/) | CEP, CNPJ, DDD, bancos, feriados, FIPE, taxas | Parcial | Projeto comunitário open source; sem chave, rate limit | API oficial | ✅ Uso via API; ⚠️ sem SLA — ter plano B |
| [IBGE — Serviço de Dados](https://servicodados.ibge.gov.br/api/) | Localidades, malhas, agregados/SIDRA oficiais | Parcial | Dados públicos oficiais; citar fonte | API oficial | ✅ Dados públicos — atribuir IBGE |
| [Banco Central — Dados Abertos/SGS](https://api.bcb.gov.br/dados/serie/) | Séries econômicas (Selic, IPCA, PTAX…) | Parcial | Dados públicos oficiais | API oficial | ✅ Dados públicos — citar BCB |
| [dados.gov.br](https://dados.gov.br/) | Catálogo nacional de dados abertos | Parcial | Dados abertos com licença por conjunto nos metadados (ex.: CC BY, ODbL); termos adicionais podem valer por conjunto | API/catálogo | ⚠️ Verificar a licença de cada conjunto nos metadados |
| [ViaCEP](https://viacep.com.br/) | Consulta de CEP | Não | Serviço gratuito, termos próprios | API oficial | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [OpenStreetMap](https://www.openstreetmap.org/) + Nominatim | Mapas/geocodificação | Parcial | Dados ODbL (atribuição + share-alike de bases derivadas); Nominatim com limite 1 req/s e User-Agent | API com limites ou self-host | ✅ Dados abertos — ODbL; respeitar política de uso |
| [Open-Meteo](https://open-meteo.com/) | Previsão do tempo por coordenadas | Parcial | Grátis p/ uso não comercial; comercial = plano pago | API oficial | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (uso comercial) |
| [Open Library](https://openlibrary.org/) / Gutendex | Metadados de livros / catálogo Gutenberg | Parcial | Metadados Open Library em domínio público/CC0; Gutendex MIT; direitos dos textos variam por obra/jurisdição | API oficial | ⚠️ Metadados livres (CC0/MIT); verificar direitos de cada obra antes de reproduzir o texto |
| [Met Museum Open Access](https://www.metmuseum.org/art/collection) / Art Institute of Chicago | Arte de museus via API | Parcial | CC0 apenas nas imagens/dados marcados Open Access/CC0 (Met e AIC); demais obras restritas, licenciar à parte | API filtrando direitos | ⚠️ CC0 só no que estiver marcado Open Access/CC0; verificar cada obra |
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | API fake p/ protótipos/testes | Sim | MIT (repositório typicode/jsonplaceholder); API hospedada gratuita p/ testes, sem garantia | API de teste | ✅ Código aberto — MIT; ⚠️ não usar como produção |
| [CoinGecko](https://www.coingecko.com/en/api) | Preços cripto | Não | API com chave/limites e planos | API oficial | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Hugging Face Hub/Datasets](https://huggingface.co/datasets) | Modelos e datasets | Parcial | Licença por modelo/dataset, declarada no card do repositório; pode ser restritiva ou customizada | API/download com licença do item | ⚠️ Verificar licença de cada item no card; fixar revisão |
| [Kaggle Datasets](https://www.kaggle.com/datasets) | Datasets variados | Parcial | Licença por dataset, escolhida por quem publica (CC0 a NC/Other); conferir na página de cada dataset | Download conforme licença | ⚠️ Verificar licença de cada dataset; evitar NC/Other/Unknown em uso comercial |
| [awesome-public-datasets](https://github.com/awesomedata/awesome-public-datasets) | Lista de datasets públicos | Sim | MIT (lista); cada dataset linkado tem licença própria | Índice/link | ✅ Código aberto — MIT (lista); ⚠️ verificar licença de cada dataset |
| [MarkItDown](https://github.com/microsoft/markitdown) | Converte PDF, Office, HTML, imagens, áudio e ZIP para Markdown pronto p/ LLM/RAG | Sim | MIT (rotas Azure opcionais são pagas, termos próprios) | `pip install 'markitdown[all]'`, CLI ou API Python; sanitizar entrada não confiável | ✅ Código aberto — MIT |
| [duckdb/duckdb](https://github.com/duckdb/duckdb) | Banco analítico SQL embutido que consulta CSV/Parquet/JSON direto, sem servidor; agentes analisam arquivos e dados locais | Sim | MIT (sem edição enterprise); extensões comunitárias têm licenças próprias | `pip install duckdb` (ou CLI/Wasm/Node); SQL direto sobre arquivos | ✅ Código aberto — MIT |
| [docling-project/docling](https://github.com/docling-project/docling) | Converte PDF/Office/HTML/e-mail/imagens em Markdown/JSON estruturado (layout, tabelas, ordem de leitura) p/ ingestão RAG local, mais profundo que o MarkItDown | Parcial | MIT no código; modelos baixados têm licenças próprias | `pip install docling`, CLI, API Python, docling-serve ou MCP próprio | ⚠️ MIT no código; conferir a licença de cada modelo antes de redistribuir |
| [Base dos Dados](https://basedosdados.org/) | Datalake público brasileiro tratado (IBGE, TSE, saúde, educação) consultável por SQL, pacotes Python/R e MCP próprio, sem baixar CSV cru | Parcial | Licença varia por repositório (sdk MIT, backend GPL-3.0) e por conjunto de dados/fonte original; BigQuery usa projeto Google Cloud próprio | `pip install basedosdados` + SQL no BigQuery ou MCP `basedosdados/mcp` | ⚠️ Conferir licença do dataset e do repo antes de reusar |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | Crawler self-hosted que renderiza páginas e devolve Markdown limpo/JSON estruturado p/ RAG e extração de dados por agentes | Sim | Apache-2.0 com cláusula adicional de atribuição obrigatória em distribuições/usos públicos; cloud hospedada é produto separado | `pip install crawl4ai`, Docker ou servidor MCP, mantendo a atribuição exigida | ✅ Código aberto — Apache-2.0 + atribuição obrigatória |

## 9. Qualidade de projeto

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [Playwright](https://playwright.dev/) | Testes E2E e automação de browser | Sim | Apache-2.0 | Dependência dev | ✅ Código aberto — Apache-2.0 |
| [Vitest](https://vitest.dev/) | Testes unitários/componentes | Sim | MIT | Dependência dev | ✅ Código aberto — MIT |
| [Testing Library](https://testing-library.com/) | Testes orientados ao usuário | Sim | MIT nos pacotes principais (dom, react, jest-dom, user-event); outros pacotes da org, conferir individualmente | Dependência dev | ✅ Código aberto — MIT (pacotes principais) |
| [ESLint](https://eslint.org/) + typescript-eslint | Lint JS/TS | Sim | MIT | Dependência dev | ✅ Código aberto — MIT |
| [Prettier](https://prettier.io/) | Formatação | Sim | MIT | Dependência dev | ✅ Código aberto — MIT |
| [Biome](https://biomejs.dev/) | Lint+format rápido | Sim | Licença dual MIT ou Apache-2.0, à escolha de quem usa | Dependência dev | ✅ Código aberto — MIT/Apache-2.0 |
| [axe-core](https://github.com/dequelabs/axe-core) | Regras de acessibilidade automatizadas | Sim | MPL-2.0 (copyleft por arquivo) | Dependência dev | ✅ Código aberto — MPL-2.0 |
| [Pa11y](https://pa11y.org/) | Acessibilidade via CLI/CI | Sim | LGPL-3.0 | CLI dev | ✅ Código aberto — LGPL-3.0 |
| [Lighthouse / Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Auditoria performance/a11y/SEO | Sim | Apache-2.0 | CLI/CI | ✅ Código aberto — Apache-2.0 |
| [Storybook](https://storybook.js.org/) | Docs/testes/a11y de componentes | Sim | MIT | Dependência dev | ✅ Código aberto — MIT |
| [Style Dictionary](https://styledictionary.com/) | Design tokens → CSS/iOS/Android | Sim | Apache-2.0 | Dependência dev | ✅ Código aberto — Apache-2.0 |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | Detecção de segredos | Parcial | MIT (CLI); Action pode exigir licença em org | CLI/pre-commit/CI | ✅ MIT (CLI); ⚠️ checar Action |
| [Semgrep](https://semgrep.dev/) | SAST por regras | Parcial | Engine LGPL-2.1; regras oficiais sob Semgrep Rules License v1.0 (uso interno, sem redistribuir); plataforma comercial à parte | CLI em CI | ⚠️ Parcial — engine LGPL-2.1; não redistribuir as regras oficiais |
| [Trivy](https://github.com/aquasecurity/trivy) / OSV-Scanner | Vulnerabilidades em deps/containers | Sim | Apache-2.0 | CLI/CI | ✅ Código aberto — Apache-2.0 |
| [Renovate](https://github.com/renovatebot/renovate) | PRs de atualização de dependências | Sim | AGPL-3.0 | App/self-host | ✅ Código aberto — AGPL-3.0 |
| Dependabot (GitHub) | Alertas/PRs de dependências | Não | Recurso da plataforma GitHub | Ativar no repo | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (serviço) |
| [Docusaurus](https://docusaurus.io/) | Sites de documentação | Sim | MIT | Dependência | ✅ Código aberto — MIT |
| [WCAG / WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) | Referência oficial de acessibilidade/padrões | Parcial | Documentos W3C com termos próprios | Link/checklist próprio | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (referenciar, não copiar integral) |
| [Oxc (Oxlint + Oxfmt)](https://github.com/oxc-project/oxc) | Linter JS/TS em Rust compatível com regras ESLint (Oxlint 1.0) e formatador compatível com Prettier (Oxfmt) | Sim | MIT (há `THIRD-PARTY-LICENSE` p/ código portado) | `npx oxlint@latest`/`npx oxfmt@latest`, devDependencies e CI; fixar versão do Oxfmt (pré-1.0) | ✅ Código aberto — MIT; ⚠️ Oxfmt pré-1.0 pode mudar entre releases |
| [webpro-nl/knip](https://github.com/webpro-nl/knip) | Acha arquivos, exports e dependências não usados (e não declarados) em projetos JS/TS: limpa o código morto que agentes deixam; tem servidor MCP oficial | Sim | ISC | `npm init @knip/config` e rodar no CI; revisar antes de usar `--fix` | ✅ Código aberto — ISC |
| [ossf/scorecard](https://github.com/ossf/scorecard) | OpenSSF Scorecard: checks pontuados (0–10) de práticas de segurança de repositórios — agente julga dependência antes de adotar | Sim | Apache-2.0 (dados da REST API sob CDLA Permissive 2.0) | GitHub Action, CLI/Docker, REST API ou MCP `scorecard mcp` | ✅ Código aberto — Apache-2.0 |
| [zizmorcore/zizmor](https://github.com/zizmorcore/zizmor) | Análise estática de segurança de CI/CD (GitHub Actions, Dependabot, pre-commit): template injection, credenciais vazadas/persistidas e permissões excessivas, com autocorreção | Sim | MIT | CLI, hook pre-commit ou GitHub Action oficial no CI | ✅ Código aberto — MIT |
| [ast-grep/ast-grep](https://github.com/ast-grep/ast-grep) | Busca, lint e reescrita estrutural de código por AST (tree-sitter): agente refatora e revisa por padrão de código, sem regex frágil | Sim | MIT | CLI via npm/pip/cargo/brew; regras YAML em `sgconfig.yml` no CI | ✅ Código aberto — MIT |

## 10. Curadorias e meta-recursos

| Nome | O que é / uso para agentes | Código aberto? | Licença ou condições | Como integrar | Sinalização |
|---|---|---|---|---|---|
| [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | Lista de awesome lists | Sim | Domínio público/CC0 segundo meta-listas | Índice/link | ✅ Código aberto — CC0/domínio público |
| [0ex/more-awesome](https://github.com/0ex/more-awesome) | Meta-lista extensa de awesome lists | Sim | AGPL-3.0 | Índice/link | ✅ Código aberto — AGPL-3.0 |
| [fluyeporlaweb/awesome-design-stack](https://github.com/fluyeporlaweb/awesome-design-stack) | Recursos de design verificados (inspiração, sistemas, skills) | Sim | CC0-1.0 (lista); recursos linkados têm licenças próprias | Índice/link | ✅ Código aberto — CC0-1.0 (lista); ⚠️ verificar cada recurso linkado |
| [awesome-design-resources (bryntay)](https://github.com/bryntay/Awesome-Design-Resources-List) | Ferramentas/inspiração de design | Sim | GPL-3.0 (lista, copyleft); recursos linkados têm licenças próprias | Índice/link | ✅ Código aberto — GPL-3.0 (lista, copyleft); ⚠️ verificar cada recurso linkado |
| [Awwwards](https://www.awwwards.com/) | Sites premiados, filtros por tecnologia/estilo | Não | Galeria/conteúdo de terceiros | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Land-book](https://land-book.com/) / Lapa Ninja | Galerias de landing pages | Não | Galeria; free tier | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Godly / Recent](https://godly.website/) | Curadoria de sites de alto padrão visual/motion | Não | Galeria | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [SiteInspire](https://www.siteinspire.com/) | Showcase curado por estilo/tipo/tema | Não | Galeria | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Mobbin](https://mobbin.com/) | Telas/fluxos reais de apps web/mobile | Não | Freemium/pago; screenshots de terceiros | Inspiração de padrões; não copiar telas | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Refero](https://refero.design/) | Screenshots de produtos reais por componente/página | Não | Pago/freemium | Inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [Dribbble](https://dribbble.com/) / [Behance](https://www.behance.net/) | Portfólios/conceitos/case studies | Não | Conteúdo dos autores | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [CSS Design Awards](https://www.cssdesignawards.com/) / The FWA | Prêmios/galerias de design digital | Não | Galeria | Apenas inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [One Page Love](https://onepagelove.com/) | Sites de página única | Não | Galeria/templates com termos próprios | Inspiração/link | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Análises DESIGN.md de sistemas de sites p/ agentes | Parcial | MIT (repositório/documentos); marcas e identidades visuais pertencem aos sites de origem, sem transferência de direitos | Referência; não reproduzir identidade alheia | ✅ MIT (repo); ⚠️ não usar marcas/identidades de terceiros como próprias |
| [dukeluo/awesome-awesome-ai](https://github.com/dukeluo/awesome-awesome-ai) | Meta-lista de listas de IA | Sim | MIT | Índice/link | ✅ Código aberto — MIT |
| [vostoklabs/ui-catalogue](https://github.com/vostoklabs/ui-catalogue) | **Catálogo de interface de usuário para agentes:** espelho aberto de um catálogo de design com milhares de designs e apps — sites, elementos de UI, motion, gráficos, anúncios e telas reais de apps — organizado por seção/categoria, tags e criadores, com índices JSON/JSONL, `AGENTS.md` com receitas de busca e `llms.txt`, pensado para o agente filtrar referências (ex.: dashboards fintech dark) e abrir só as imagens relevantes; clone completo é grande por causa dos vídeos | Parcial | Repositório sob GPL-3.0, mas o próprio README diz que nada ali é do autor nem do catálogo original: cada design pertence ao seu criador e cada tela à empresa do app, com crédito e link à fonte | Apenas referência/inspiração e busca de padrões; não redistribuir mídia nem usar designs/telas como assets do projeto; creditar criadores | **REA — verificar licença/uso antes de integrar; não copiar sem permissão** (direitos de terceiros sobre todo o conteúdo visual) |
| [awesome-selfhosted/awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) | Lista curada de software livre self-hostable por categoria: substitutos abertos e hospedáveis p/ SaaS ao montar stack própria | Sim | CC BY-SA 3.0 (lista); cada app listado tem licença própria | Consulta ao README/site ou dados legíveis por máquina no repo awesome-selfhosted-data | ✅ Aberto — CC BY-SA 3.0 (lista); ⚠️ conferir a licença de cada app |
| [piotrkulpinski/open-source-alternatives](https://github.com/piotrkulpinski/open-source-alternatives) | Curadoria de alternativas open source a software proprietário por categoria, com licença e estrelas (site OpenAlternative) | Sim | CC0-1.0 (lista); cada projeto listado tem licença própria | Consulta ao README/site ao escolher ferramenta, filtrando por licença | ✅ Aberto — CC0-1.0 (lista) |

---

## Proposta de estrutura de pastas/taxonomia

```text
biblioteca-ia/
├── AGENTS.md                  # como agentes devem consultar a biblioteca
├── llms.txt                   # índice machine-readable
├── README.md
├── catalogo/                  # 1 arquivo .md por recurso (frontmatter abaixo)
│   ├── 01-skills-mcp/
│   ├── 02-infra-agentes/
│   ├── 03-frontend/
│   ├── 04-animacao-web/
│   ├── 05-video-motion/
│   ├── 06-midia-assets/
│   ├── 07-ia-generativa/
│   ├── 08-dados-apis/
│   ├── 09-qualidade/
│   └── 10-curadorias/
├── skills/                    # SKILL.md próprias/validadas (só licença compatível)
├── templates/                 # starters próprios (não copiar templates pagos)
├── checklists/                # a11y, performance, SEO, segurança, licenças
├── referencias-rea/           # só links + notas de inspiração (nada copiado)
└── licencas/                  # avisos MIT/Apache/CC e registro de atribuições
```

Regra de ouro: separar fisicamente **código/assets incorporáveis** (licença permissiva/CC0, com aviso) de **referências REA** (só link + descrição própria e, quando fizer sentido e for lícito/autorizado, estudo com o REA para reimaginar uma versão própria). Nunca misturar os dois na mesma pasta.

## Esquema de metadados (frontmatter YAML) por item

```yaml
---
id: magic-ui
nome: Magic UI
categoria: 04-animacao-web
subcategorias: [componentes-animados, landing]
url_oficial: https://magicui.design/
tipo: biblioteca # biblioteca|skill|mcp|api|asset|modelo|galeria|lista|ferramenta
uso_para_agentes: "Componentes animados via registry shadcn para landing pages"
codigo_aberto: sim # sim|nao|parcial|verificar
licenca: MIT
rea: false # true => não copiar sem permissão
uso_comercial: permitido # permitido|restrito|nao|verificar
atribuicao_exigida: aviso-licenca # nenhuma|aviso-licenca|credito-visivel
copyleft: nenhum # nenhum|fraco|forte|share-alike
integracao: registry-shadcn # dependencia|submodule|copiar-com-aviso|api|mcp|link|inspiracao
docs_para_agentes: [llms.txt, mcp, exemplos] # o que existir de fato
verificado_em: 2026-12-30
fonte_verificacao: "LICENSE do repositório oficial"
observacoes: "Pro é comercial; só a parte MIT entra na biblioteca."
---
```

## Lacunas e próximos passos

1. **Verificação item a item na fonte oficial** dos marcados ⚠️/Verificar (anthropics/skills, Letta, Piper/vozes, GFPGAN, PrimeVue/PrimeReact, listas sem LICENSE) antes de qualquer cópia.
2. **Segurança de skills/MCP:** skills e MCP servers executam código/comandos — criar processo de auditoria (ler SKILL.md/scripts, permissões, rede) antes de recomendar instalação; listas grandes não são auditoria.
3. **Pesos de modelos:** registrar licença por checkpoint/revisão exata no Hugging Face (código ≠ pesos), especialmente FLUX dev, SD 3.5, MusicGen, XTTS.
4. **Assets:** criar registro de atribuição por arquivo (Openverse/Wikimedia/Freesound/OpenGameArt) e filtrar CC0/CC BY por padrão; evitar NC/SA em projetos comerciais fechados.
5. **Atualidade:** licenças mudam (ex.: PrimeUI, Blender MCP MIT→GPL citado na pesquisa); agendar revalidação trimestral e fixar versões.
6. **Cobertura futura:** templates completos open source por stack, design systems governamentais (ex.: Gov.br DS — não verificado nesta etapa), fontes/ícones brasileiros, datasets em pt-BR, e avaliação prática (testar cada top item num projeto-piloto).

## O que ainda precisa ser confirmado

- Nem toda URL foi aberta e conferida página a página nesta etapa; números de popularidade/estrelas foram evitados por variarem rápido.
- Licenças marcadas “Verificar/Parcial” têm conflito entre fontes ou não foram confirmadas na fonte oficial nesta etapa.
- Preços e limites de planos pagos devem ser reconfirmados antes de qualquer compra.
- As URLs oficiais de cada recurso estão nas próprias tabelas, na coluna **Nome**.
