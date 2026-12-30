# Playbook: agente com MCP e skills

Objetivo: agente de código/produto com ferramentas reais e processo confiável.

## Stack principal
- Skills: [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0 por pasta; conferir a skill) + [obra/superpowers](https://github.com/obra/superpowers) (MIT) + [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).
- MCP: [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) (Apache-2.0/MIT) + [Context7](https://github.com/upstash/context7) (MIT) para docs + [Playwright MCP](https://github.com/microsoft/playwright-mcp) (Apache-2.0) para navegador.
- Framework (se for produto): [LangGraph](https://github.com/langchain-ai/langgraph) (MIT) ou [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) (MIT).
- Avaliação: [promptfoo](https://github.com/promptfoo/promptfoo) (MIT) + [Langfuse](https://github.com/langfuse/langfuse) (MIT core).
- Descoberta: [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) (MIT, lista) e o MCP desta biblioteca (`mcp/`).

## Alternativa de estilo diferente
Leve e direto: [smolagents](https://github.com/huggingface/smolagents) (Apache-2.0) ou [Pydantic AI](https://github.com/pydantic/pydantic-ai) (MIT). Curinga: [Mcp-Brasil](https://github.com/Mcp-Brasil/mcp-brasil) (MIT) para dados brasileiros. Contexto estrutural do codebase: [Graphify](https://github.com/Graphify-Labs/graphify) (Apache-2.0, conferir LICENSE-MIT adicional).

## Passos
1. Liste as ferramentas mínimas; cada MCP é código executando — leia antes de instalar.
2. Instruções do projeto em AGENTS.md; skills versionadas no repo.
3. Permissões mínimas por ferramenta; aprovação humana para escrita/pagamento.
4. Evals com casos reais antes de soltar para usuários.
