# Servidor de IA da Biblioteca IA

Worker gratuito na Cloudflare que refina a seleção do "Montar meu projeto".
Usa **Workers AI** (modelo `@cf/google/gemma-4-26b-a4b-it`, cota gratuita de
10.000 Neurons/dia). **Nenhuma chave** de DeepSeek/OpenAI/outro provedor:
a autenticação é a conta Cloudflare. Nenhum segredo neste repositório.

## Deploy (uma vez, na conta da Pk)

1. Crie a conta gratuita em https://dash.cloudflare.com/sign-up (sem cartão
   para o plano Workers Free).
2. Na pasta `worker/`: `npx wrangler login` e depois `npx wrangler deploy`.
3. Copie a URL publicada (algo como
   `https://biblioteca-ia.<seu-subdominio>.workers.dev`).
4. Cole essa URL na constante `IA_WORKER_URL` no topo de `docs/app.js`
   e publique o site. Pronto: o botão "Refinar com IA" passa a funcionar.

Sem deploy, o site segue com a seleção local instantânea ao digitar.

Nota: a conexão Cloudflare da Muse é somente leitura (sem
`workers-scripts.write` nem `page.write`), então ela não consegue fazer
este deploy; o passo manual acima é o caminho.

## API pública de consulta (GET, sem IA)

Além do POST de IA, o Worker serve leitura aberta do catálogo público
(sem gastar cota): `GET /`, `/stats`, `/buscar?q=&tag=&categoria=&faixa=&nota_min=&aberto=1&limite=`,
`/item/<id>` e `/recomendar?objetivo=`. Detalhes e exemplos em
[../API.md](../API.md). Para atualizar um Worker já no ar: colar o
conteúdo novo de `src/index.js` em Edit code → Deploy (binding `AI`
não muda).

## Proteções

- POST de IA só aceita a origem `https://albinobrancox.github.io` (CORS); GET de leitura pública é aberto (dado já público), com limite de 60/min por IP.
- Prompt limitado a 600 caracteres; saída limitada a 700 tokens / 9 itens.
- Rate limit simples por IP (10/minuto, best-effort).
- O modelo só escolhe entre candidatos reais do catálogo público;
  qualquer id fora do acervo é descartado antes de responder.
- Cota gratuita estourada = erro tratado; o site mantém a seleção local.

## Teste local (sem conta)

`node test/teste.mjs` — roda o Worker com modelo mockado e catálogo real
do repositório, exercitando origem, tamanho e ids válidos.
