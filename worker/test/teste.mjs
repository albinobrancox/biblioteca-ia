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

process.exit(falhas ? 1 : 0);
