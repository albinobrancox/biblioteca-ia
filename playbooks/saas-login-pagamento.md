# Playbook: SaaS com login e pagamento

Objetivo: produto web com contas, cobrança e painel, sem reinventar a base.

## Stack principal
- UI: [shadcn/ui](https://ui.shadcn.com/) (MIT) + [Tailwind CSS](https://tailwindcss.com/) (MIT); tabelas/dados com [TanStack Table/Query](https://tanstack.com/) (MIT); gráficos com [Recharts](https://recharts.org/) (MIT).
- Processo do agente: [obra/superpowers](https://github.com/obra/superpowers) (MIT) para spec/plano/review; [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) para alinhamento e TDD.
- Qualidade: [Vitest](https://vitest.dev/) (MIT) + [Testing Library](https://testing-library.com/) (MIT) + [Playwright](https://playwright.dev/) (Apache-2.0).
- Segurança: [Gitleaks](https://github.com/gitleaks/gitleaks) (MIT) + [Trivy](https://github.com/aquasecurity/trivy) (Apache-2.0). Segredo nunca no repo.
- Login/pagamento: provedor oficial da sua stack (fora do acervo) — chaves só em variáveis de ambiente do servidor.

## Alternativa de estilo diferente
Painel denso estilo enterprise: [Ant Design](https://ant.design/) (MIT) ou [Material UI](https://mui.com/) (MIT core). Curinga: [daisyUI](https://daisyui.com/) (MIT) para protótipo rápido.

## Passos
1. Spec curta: usuário, plano, o que é pago e o que é grátis.
2. Auth + billing primeiro, com webhooks testados (sandbox).
3. Painel mínimo: conta, uso, fatura. Depois o resto.
4. Testes de fluxo crítico (cadastro, pagar, cancelar) no CI.
5. Logs de erro e métricas antes do lançamento.
