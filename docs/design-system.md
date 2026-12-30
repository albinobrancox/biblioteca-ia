# Design system da Biblioteca IA

Método: prioridades da skill ui-ux-pro-max (acessibilidade, toque, performance, layout, tipografia/cor, motion), implementado do zero. Regras da casa prevalecem: sem degradê roxo, glass, glow, emojis ou ícones decorativos; pouco texto, detalhe sob demanda.

## Tokens (docs/index.html)

- Cor semântica, nunca hex solto em componente: `--bg`, `--surface`, `--surface2`, `--ink`, `--muted`, `--faint`, `--border`, `--border-strong`, `--accent`, `--lime`, `--green/--red/--amber` com fundos próprios.
- Tema segue o sistema (`prefers-color-scheme`); botão fixa claro/escuro e salva a escolha.
- Contraste mínimo 4.5:1 para texto nos dois temas, inclusive `faint` e cores de categoria (variantes `--cat-l`/`--cat-d` via `light-dark()`).
- Espaçamento: `--space-1..7` (4–48px). Tipo: `--text-xs..lg`, base 16px, entrelinha 1.55, números tabulares.
- Raio único `--radius` (18px); sombra discreta, sem glow.

## Componentes e estados

- Alvo de toque mínimo 44px (botões) / 40px (itens de filtro e navegação), espaçamento de 8px+ entre alvos.
- Foco sempre visível: contorno de 2.5px em `--accent` com offset. Nunca remover.
- Estados hover só em dispositivos com hover; active com escala leve; desabilitado com opacidade e sem movimento.
- Card clicável sem interativo aninhado: título linka o recurso, botão "Detalhes" abre o modal (teclado e leitor de tela).
- Sidebar de filtros recolhível no desktop (escolha salva), gaveta com fundo e Esc no mobile. Badge conta filtros ativos; "Limpar" zera tudo.
- Busca com debounce de 120ms e atalho `/`; estado dos filtros na URL (link compartilhável).
- Modal nativo `<dialog>`: Esc fecha, clique fora fecha, altura máxima com rolagem interna.

## Layout e motion

- Container fluido: largura total com respiro lateral proporcional; grade de cards `auto-fill` a partir de 330px; sem rolagem horizontal.
- Rolagem infinita com `IntersectionObserver`; imagens e dados sob demanda.
- Motion só com significado: entrada suave dos cards, hover discreto. `prefers-reduced-motion` desliga tudo.

## Checklist antes de publicar

1. Contraste 4.5:1 nos dois temas. 2. Foco visível em tudo que é clicável. 3. Alvos ≥40px. 4. Sem rolagem horizontal no mobile. 5. Reduced-motion respeitado. 6. `python3 scripts/validar.py` passando.
