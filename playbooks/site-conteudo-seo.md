# Playbook: site de conteúdo e SEO

Objetivo: site rápido, encontrável e fácil de manter, com agentes ajudando no conteúdo.

## Stack principal
- Base: [Tailwind CSS](https://tailwindcss.com/) (MIT) + [daisyUI](https://daisyui.com/) (MIT) ou [Bootstrap](https://getbootstrap.com/) (MIT); docs com [Docusaurus](https://docusaurus.io/) (MIT).
- Conteúdo assistido: [Fabric](https://github.com/danielmiessler/fabric) (MIT) para padrões de escrita/resumo; [MarkItDown](https://github.com/microsoft/markitdown) (MIT) para converter fontes.
- Mídia: [Unsplash](https://unsplash.com/) / [Pexels](https://www.pexels.com/) (licença própria) ou [Openverse](https://openverse.org/) (CC por obra — confira cada uma).
- Dados abertos para pautas: [BrasilAPI](https://brasilapi.com.br/), [IBGE](https://servicodados.ibge.gov.br/api/), [dados.gov.br](https://dados.gov.br/) (licença por conjunto).
- Qualidade: [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) (Apache-2.0) + [axe-core](https://github.com/dequelabs/axe-core) (MPL-2.0).

## Alternativa de estilo diferente
Visual editorial forte: [Codrops](https://tympanus.net/codrops/) (demos MIT) como referência de layout + [GSAP](https://gsap.com/) (licença própria gratuita, não OSS). Curinga: [AOS](https://github.com/michalsnik/aos) (MIT) para reveal simples.

## Passos
1. Arquitetura de conteúdo: temas, páginas-pilar, links internos.
2. HTML semântico, metadados e sitemap desde o primeiro deploy.
3. Imagens otimizadas com crédito/licença registrados.
4. Revisão humana do texto gerado; nada de conteúdo em massa sem valor.
5. Meça Core Web Vitals a cada publicação.
