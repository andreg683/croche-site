# Trocar credenciais do Super Admin

Somente as credenciais de acesso do admin existente mudam. Nenhuma alteração de página, layout, conteúdo ou funcionalidade.

## O que será feito
1. Confirmar a conta admin atual no sistema de login (a do briefing original era `patricruan1@gmail.com`).
2. Atualizar **essa mesma conta** (sem criar outra):
   - E-mail: `andrelaurianogarcia@gmail.com` (já confirmado, sem precisar clicar em link)
   - Senha: a nova senha informada
3. Testar o login em `/admin/login` com as novas credenciais e confirmar que abre o painel.

## Segurança
- A senha é gravada pelo próprio sistema de login da aplicação, que guarda só uma versão criptografada (hash) — nunca em texto puro nem no código.
- O e-mail/senha antigos deixam de funcionar.

## Detalhes técnicos
- Atualização via Auth Admin API (`updateUserById` com `email`, `password`, `email_confirm: true`) executada uma única vez, sem arquivos de código alterados e sem migrações.
- Nenhuma tabela de conteúdo é tocada.
