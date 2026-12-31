# Curadoria e contribuições

Poucas regras, todas obrigatórias:

1. **Fonte oficial sempre.** Licença conferida no `LICENSE` ou na página
   oficial de termos — nunca em resumo de terceiros.
2. **Sem duplicar.** Confira nome e URL em `data/catalogo.json` antes.
3. **Diversidade.** A lista é grande de propósito. Item de nicho bom vale
   tanto quanto o popular óbvio; não encha o acervo de clones do mesmo tipo.
4. **Sinalização honesta.** Código aberto com licença identificada; REA para
   não aberto/restritivo (estudar e reimaginar, não copiar); Híbrido (⚠️)
   quando a licença varia por obra/arquivo/pasta/pacote — conferir o item
   específico antes de usar.
5. **Nada de segredo** nem dado pessoal em nenhum arquivo.
6. **Gerados não se editam.** Edite `catalogo.md`, rode
   `python3 scripts/build_catalogo.py` e `python3 scripts/validar.py`.
7. **Remoção/correção:** se você é autor de algo catalogado e quer correção
   ou remoção, abra uma issue no repositório.

## Interface (TypeScript gradual, sem build)

O JS da interface vive em `docs/app.js` com tipos via JSDoc (`// @ts-check`).
O navegador roda o arquivo direto — nenhuma etapa de build na publicação.
Antes de publicar mudança na interface, confira os tipos:

    npx -y -p typescript tsc -p jsconfig.json

A checagem é estrita (`strict` + `checkJs`); erro de tipo bloqueia a publicação.
