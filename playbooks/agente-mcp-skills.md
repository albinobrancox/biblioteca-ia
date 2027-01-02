# Playbook: agente com MCP e skills

Objetivo: agente de código/produto com ferramentas reais e processo confiável.

## Stack principal
- Skills: [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0 por pasta; conferir a skill) + [obra/superpowers](https://github.com/obra/superpowers) (MIT) + [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).
- MCP: [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) (Apache-2.0/MIT) + [Context7](https://github.com/upstash/context7) (MIT) para docs + [Playwright MCP](https://github.com/microsoft/playwright-mcp) (Apache-2.0) para navegador.
- Framework (se for produto): [LangGraph](https://github.com/langchain-ai/langgraph) (MIT) ou [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) (MIT).
- Avaliação: [promptfoo](https://github.com/promptfoo/promptfoo) (MIT) + [Langfuse](https://github.com/langfuse/langfuse) (MIT core).
- Interface do agente: [AG-UI](https://github.com/ag-ui-protocol/ag-ui) (MIT) p/ eventos agente↔UI + [CopilotKit](https://github.com/CopilotKit/CopilotKit) (MIT) p/ chat/UI generativa em React, ou [OpenUI](https://github.com/thesysdev/openui) (MIT) p/ o agente emitir componentes reais em DSL. Pesquisa recente citada: [last30days-skill](https://github.com/mvanhorn/last30days-skill) (MIT). Simplicidade: [ponytail](https://github.com/DietrichGebert/ponytail) (MIT) contra over-engineering. Memória temporal: [Graphiti](https://github.com/getzep/graphiti) (Apache-2.0). Desktop: [agent-desktop](https://github.com/vercel-labs/agent-desktop) (Apache-2.0) via acessibilidade.
- Segurança/contexto: [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) (Apache-2.0) escaneia skills antes de instalar; [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) (MIT) indexa o codebase em grafo local. Economia de contexto: [headroom](https://github.com/headroomlabs-ai/headroom) (Apache-2.0) comprime saídas de ferramentas e [caveman](https://github.com/JuliusBrussee/caveman) (Apache-2.0) encurta respostas. Execução isolada auto-hospedada: [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) (Apache-2.0).
- Auditoria/analytics: [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (MIT) p/ revisão de segurança verificável; [google-analytics-mcp](https://github.com/googleanalytics/google-analytics-mcp) (Apache-2.0) p/ o agente ler métricas GA4. Memória plug-and-play: [claude-mem](https://github.com/thedotmack/claude-mem) (Apache-2.0). Sandbox self-hosted em microVM: [CubeSandbox](https://github.com/TencentCloud/CubeSandbox) (Apache-2.0).
- Harness pronto: [ECC](https://github.com/affaan-m/ECC) (MIT) reúne skills/subagentes/hooks/memória multi-agente — revisar hooks antes de ativar. Navegador: [browser-use](https://github.com/browser-use/browser-use) (MIT). Web p/ agente: [Firecrawl](https://github.com/firecrawl/firecrawl) (AGPL-3.0 no servidor, MIT nos SDKs). Evals: [awesome-evals](https://github.com/benchflow-ai/awesome-evals) (CC0-1.0).
- Dados/observabilidade via MCP: [mcp-toolbox](https://github.com/googleapis/mcp-toolbox) (Apache-2.0) p/ bancos e [mcp-grafana](https://github.com/grafana/mcp-grafana) (Apache-2.0) p/ métricas/logs, preferindo modo read-only.
- Construir o próprio MCP: [FastMCP](https://github.com/PrefectHQ/fastmcp) (Apache-2.0) em Python; automação visual com MCP: [n8n](https://github.com/n8n-io/n8n) (⚠️ SUL/Enterprise por arquivo).
- Memória em grafo: [cognee](https://github.com/topoteretes/cognee) (Apache-2.0). Gateway multi-provedor: [litellm](https://github.com/BerriAI/litellm) (⚠️ núcleo MIT, pasta enterprise à parte). Busca web via MCP: [exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) (MIT no servidor, API com cota).
- Descoberta: [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) (MIT, lista) e o MCP desta biblioteca (`mcp/`).

## Alternativa de estilo diferente
Leve e direto: [smolagents](https://github.com/huggingface/smolagents) (Apache-2.0) ou [Pydantic AI](https://github.com/pydantic/pydantic-ai) (MIT). Curinga: [Mcp-Brasil](https://github.com/Mcp-Brasil/mcp-brasil) (MIT) para dados brasileiros. Contexto estrutural do codebase: [Graphify](https://github.com/Graphify-Labs/graphify) (Apache-2.0, conferir LICENSE-MIT adicional).

## Passos
1. Liste as ferramentas mínimas; cada MCP é código executando — leia antes de instalar.
2. Instruções do projeto em AGENTS.md; skills versionadas no repo.
3. Permissões mínimas por ferramenta; aprovação humana para escrita/pagamento.
4. Evals com casos reais antes de soltar para usuários.
