// Teste real do Worker sem conta Cloudflare: modelo mockado, catálogo real.
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

const catalogo = JSON.parse(readFileSync(new URL("../../data/catalogo.json", import.meta.url), "utf8"));
const idsReais = new Set(catalogo.itens.map((i) => i.id));

// O Worker busca o catálogo público; aqui servimos o arquivo do repo.
globalThis.fetch = async () => new Response(JSON.stringify(catalogo), { status: 200 });

// Modelo mock: escolhe candidatos reais da lista recebida + 1 id inventado.
const env = {
  AI: {
    async run(modelo, entrada) {
      if (entrada.messages[0].content.includes("escrever prompts")) {
        const ferramentas = JSON.parse(entrada.messages[1].content.split("Ferramentas sugeridas pela plataforma:\n")[1]);
        return { response: "Objetivo\nCriar um jogo no navegador.\n\nStack e ferramentas\n" +
          ferramentas.map((f) => "- " + f.nome + " (" + f.url + ") — " + f.papel + ", licenca: " + f.licenca).join("\n") +
          "\n\nCriterios de aceite e testes\nTestar cada funcionalidade exercitando o comportamento real. " +
          "Design sem cara de IA, acessibilidade, performance e seguranca sem expor chaves." };
      }
      const lista = JSON.parse(entrada.messages[1].content.split("Candidatos:\n")[1]);
      const nicho = lista.find((c) => c.faixa === "nicho" || c.faixa === "experimental");
      const selecao = [
        { id: lista[0].id, papel: "Maior nota", motivo: "mock: topo dos candidatos" },
        { id: lista[1].id, papel: "Alternativa", motivo: "mock: alternativa" },
        ...(nicho ? [{ id: nicho.id, papel: "Curinga de nicho", motivo: "mock: nicho" }] : []),
        { id: "item-inventado-xyz", papel: "Maior nota", motivo: "mock: deve ser descartado" },
      ];
      return { response: JSON.stringify({ selecao }) };
    },
  },
};

const ORIGEM = "https://albinobrancox.github.io";
const chamar = (body, origin = ORIGEM) =>
  worker.fetch(new Request("https://biblioteca-ia-ia.exemplo.workers.dev/", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin, "CF-Connecting-IP": "203.0.113.7" },
    body: JSON.stringify(body),
  }), env);

let falhas = 0;
const confere = (nome, ok, extra = "") => {
  console.log((ok ? "OK  " : "FALHA ") + nome + (extra ? " — " + extra : ""));
  if (!ok) falhas++;
};

// 1. Prompt do relato da Pk retorna ids válidos, sem o inventado.
const r1 = await chamar({ prompt: "criar um jogo no navegador" });
const d1 = await r1.json();
confere("jogo no navegador: 200", r1.status === 200, "status " + r1.status);
confere("ids todos reais", d1.selecao?.length >= 2 && d1.selecao.every((e) => idsReais.has(e.id)),
  (d1.selecao || []).map((e) => e.id).join(", "));
confere("id inventado descartado", !(d1.selecao || []).some((e) => e.id === "item-inventado-xyz"));
confere("CORS só da origem do site", r1.headers.get("Access-Control-Allow-Origin") === ORIGEM);

// 2. Origem errada é recusada.
const r2 = await chamar({ prompt: "criar um jogo no navegador" }, "https://site-malicioso.example");
confere("origem errada: 403", r2.status === 403, "status " + r2.status);

// 3. Prompt gigante é recusado.
const r3 = await chamar({ prompt: "x".repeat(601) });
confere("prompt gigante: 413", r3.status === 413, "status " + r3.status);

// 4. Prompt vazio é recusado.
const r4 = await chamar({ prompt: "  " });
confere("prompt vazio: 400", r4.status === 400, "status " + r4.status);

// 5. Cota esgotada (3036/4006/mensagem) vira 429 cota_esgotada; outro erro, 502.
const chamarComErro = (erro) => worker.fetch(new Request("https://biblioteca-ia.exemplo.workers.dev/", {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: ORIGEM, "CF-Connecting-IP": "203.0.113.8" },
  body: JSON.stringify({ prompt: "criar um jogo no navegador" }),
}), { AI: { async run() { throw erro; } } });
const r5 = await chamarComErro(Object.assign(
  new Error("AiError: you have used up your daily free allocation of 10,000 neurons"), { code: 3036 }));
confere("cota esgotada: 429 cota_esgotada", r5.status === 429 && (await r5.json()).erro === "cota_esgotada", "status " + r5.status);
const r6 = await chamarComErro(new Error("modelo fora do ar"));
confere("outro erro: 502 generico", r6.status === 502, "status " + r6.status);

// 7. Modo prompt: ids reais validados, inventado fora, prompt com ferramentas.
const reais = catalogo.itens.slice(0, 3);
const r7 = await chamar({ modo: "prompt", prompt: "criar um jogo no navegador",
  ferramentas: [...reais.map((i, ix) => ({ id: i.id, papel: ["Maior nota","Alternativa","Curinga de nicho"][ix], motivo: "mock" })),
    { id: "item-inventado-xyz", papel: "Maior nota", motivo: "fora" }] });
const d7 = await r7.json();
confere("modo prompt: 200", r7.status === 200, "status " + r7.status);
confere("prompt contem objetivo e ferramentas reais",
  d7.prompt_melhorado?.includes("jogo no navegador") && reais.every((i) => d7.prompt_melhorado.includes(i.nome)),
  (d7.prompt_melhorado || "").slice(0, 120).replace(/\n/g, " | "));
confere("prompt sem id inventado", !(d7.prompt_melhorado || "").includes("item-inventado-xyz"));
const r8 = await chamar({ modo: "prompt", prompt: "criar um jogo", ferramentas: [{ id: "item-inventado-xyz" }] });
confere("modo prompt sem ferramenta valida: 400", r8.status === 400, "status " + r8.status);


// 9. API pública GET (sem IA, sem origem do site).
const get = (caminho) => worker.fetch(new Request(
  "https://biblioteca-ia.exemplo.workers.dev" + caminho,
  { headers: { "CF-Connecting-IP": "203.0.113.9" } }), env);
const g0 = await get("/");
confere("GET /: 200 + endpoints", g0.status === 200 && !!(await g0.json()).endpoints?.buscar);
const g1 = await get("/stats");
const ds = await g1.json();
confere("GET /stats: total real", g1.status === 200 && ds.total === catalogo.itens.length,
  "total " + ds.total + ", aberto " + ds.codigo_aberto + ", rea " + ds.rea);
confere("GET CORS aberto", g1.headers.get("Access-Control-Allow-Origin") === "*");
const g2 = await get("/buscar?q=jogo&limite=5");
const db = await g2.json();
confere("GET /buscar?q=jogo: itens com licenca/score",
  g2.status === 200 && db.itens.length > 0 && db.itens.length <= 5 &&
  db.itens.every((i) => i.licenca && typeof i.score === "number" && i.sinalizacao),
  db.itens.map((i) => i.id).join(", "));
const g3 = await get("/buscar?tag=video&faixa=destaque&nota_min=85&aberto=1&limite=50");
const df = await g3.json();
confere("GET /buscar filtros: so destaque >=85 aberto",
  df.itens.length > 0 && df.itens.every((i) => i.faixa === "destaque" && i.score >= 85 &&
    i.sinalizacao.includes("✅") && !i.rea && i.tags.includes("video")),
  df.total + " itens");
confere("GET /buscar limite invalido: 400", (await get("/buscar?limite=999")).status === 400);
confere("GET /buscar faixa invalida: 400", (await get("/buscar?faixa=otima")).status === 400);
confere("GET /buscar tag desconhecida: 400", (await get("/buscar?tag=naoexiste")).status === 400);
const algum = catalogo.itens[0];
const g4 = await get("/item/" + algum.id);
const di = await g4.json();
confere("GET /item/<id>: completo", g4.status === 200 && di.item.id === algum.id && "score_detalhe" in di.item);
const g5 = await get("/item/nao-existe-xyz");
confere("GET /item inexistente: 404 JSON", g5.status === 404 && !!(await g5.json()).erro);
const g6 = await get("/recomendar?objetivo=criar+um+jogo+no+navegador");
const dr = await g6.json();
const papeis = (dr.selecao || []).map((e) => e.papel);
confere("GET /recomendar: 3 papeis distintos",
  g6.status === 200 && dr.selecao.length === 3 && new Set(papeis).size === 3 &&
  new Set(dr.selecao.map((e) => e.item.id)).size === 3,
  dr.selecao.map((e) => e.papel + "=" + e.item.id).join(" | "));
confere("GET /recomendar sem objetivo: 400", (await get("/recomendar")).status === 400);
const g7 = await get("/recomendar?objetivo=loja+online+com+pagamento&aberto=1");
const dra = await g7.json();
confere("GET /recomendar aberto=1: so codigo aberto",
  dra.selecao.every((e) => e.item.sinalizacao.includes("✅") && !e.item.rea));
confere("GET rota desconhecida: 404", (await get("/nada")).status === 404);
// Regressão: POST de IA continua restrito à origem do site.
confere("POST origem errada segue 403", (await chamar({ prompt: "criar um jogo" }, "https://outro.example")).status === 403);

process.exit(falhas ? 1 : 0);
