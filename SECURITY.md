# Segurança

Este repositório é público e não contém chaves de API, tokens, senhas nem dados pessoais.

- Nunca commite segredos (`.env`, chaves, tokens, credenciais). O `.gitignore` bloqueia os arquivos mais comuns, mas a responsabilidade final é de quem commita.
- Se um segredo for exposto por acidente, revogue-o imediatamente no provedor e só depois limpe o histórico.
- Skills e servidores MCP de terceiros executam código: audite scripts e permissões antes de instalar.
- Ferramentas de engenharia reversa (REA) devem ser usadas apenas de forma lícita e autorizada.
