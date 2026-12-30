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

process.exit(falhas ? 1 : 0);
