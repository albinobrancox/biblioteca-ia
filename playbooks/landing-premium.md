# Playbook: landing premium

Objetivo: página de produto com cara própria, rápida, sem template genérico.

## Stack principal
- Direção de arte: [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT) + [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) para polish.
- Componentes: [shadcn/ui](https://ui.shadcn.com/) (MIT) + [Tailwind CSS](https://tailwindcss.com/) (MIT) + [Radix UI](https://www.radix-ui.com/) (MIT).
- Motion: [Motion](https://motion.dev/) (MIT) + [Lenis](https://lenis.darkroom.engineering/) (MIT). Hero 3D opcional: [React Three Fiber](https://github.com/pmndrs/react-three-fiber) (MIT).
- Mídia: [Unsplash](https://unsplash.com/) / [Pexels](https://www.pexels.com/) (licença própria, uso comercial sem crédito) ou [Poly Haven](https://polyhaven.com/) (CC0) para 3D.
- Qualidade: [Playwright](https://playwright.dev/) (Apache-2.0) + [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) (Apache-2.0).

## Alternativa de estilo diferente
Editorial/minimalista: [Base UI](https://base-ui.com) (MIT) + [Paper Shaders](https://shaders.paper.design/) (Apache-2.0) + tipografia de [Google Fonts](https://fonts.google.com/) (OFL). Curinga de nicho: [Vanta.js](https://github.com/tengbao/vanta) (MIT) para fundo animado discreto.

## Passos
1. Defina direção visual em 1 frase (nada de degradê roxo + vidro fosco).
2. Tokens de cor/tipo/espaço antes de qualquer seção.
3. Hero + prova + oferta + FAQ; motion só onde guia o olho.
4. Tema claro/escuro seguindo o sistema; `prefers-reduced-motion`.
5. Lighthouse e teste mobile antes de publicar.
