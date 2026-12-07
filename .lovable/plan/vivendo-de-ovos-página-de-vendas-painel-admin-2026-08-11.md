# Vivendo de Ovos — página de vendas + painel admin

Projeto novo (template em branco). Vou construir a landing page pública com os 12 blocos e um painel administrativo completo para editar todo o texto e todas as imagens.

## O que será entregue

### Backend (Lovable Cloud)
- Tabela `content_blocks`: `id` (uuid), `block_key` (texto único), `content` (JSON), `updated_at`.
- Segurança: leitura pública liberada; escrita apenas para usuário logado.
- UPSERT (por `block_key`) das 12 linhas já com todo o conteúdo real do briefing — nada de DROP/CREATE, nada de apagar dados.
- Bucket de imagens `vivendo-ovos-images`: leitura pública, upload apenas para logado.
- Usuário admin único (`patricruan1@gmail.com`) criado via Auth, cadastro público desativado.

### Página pública `/`
Fundo bege/creme, títulos marrom/dourado com destaques verdes, botões CTA verdes arredondados, mobile-first. Conteúdo lido do banco por `block_key`, na ordem:

1. `hero` — logo cursiva, headline com "gastar menos"/"faturar mais" em verde, subheadline, imagem grande, texto de apoio, CTA com rolagem suave até os planos.
2. `resultados` — carrossel com dots; cada slide é um card estilo print de WhatsApp (foto + balões com hora).
3. `quais_projetos` — lista com ✅ verde.
4. `para_quem` — card branco com sombra, lista ✔️.
5. `o_que_muda` — grade de 2 colunas com ícone + texto.
6. `bonus` — banner amarelo + cronômetro real por sessão (HH:MM:SS, sem reset falso), grade 2x2 de cards escuros com imagem.
7. `planos` — preço riscado, mockup, card Básico e card Completo (selo "MAIS ESCOLHIDO"), botões `href="#"`.
8. `compre_agora` — 3 passos, aviso, duas imagens, CTA.
9. `garantia` — selo, texto completo, CTA.
10. `faq` — accordion expansível.
11. `sobre_criador` — foto redonda, nome, texto, CTA.
12. `footer` — aviso legal completo.

### Painel admin
- `/admin/login`: e-mail e senha, mensagem de erro simples, redireciona para `/admin`.
- `/admin`: área protegida (sem sessão → login), botão de sair, menu lateral colapsável no mobile com os 12 blocos (Hero, Resultados, Quais Projetos, Para Quem, O Que Muda, Bônus, Planos, Compre Agora, Garantia, FAQ, Sobre o Criador, Rodapé).
- `/admin/blocos/{block_key}`: formulário real por bloco, com todos os campos de texto editáveis; listas repetíveis (bullets, bônus, planos, FAQ, slides) com "Adicionar item" e "Remover" por item; upload de imagem por arquivo com preview e opção de trocar.
- "Salvar alterações" grava via UPSERT com feedback de sucesso/erro; "Ver página" abre `/` em nova aba.

## Detalhes técnicos

- Ativar Lovable Cloud; uma migração cria tabela + RLS + GRANTs; bucket via ferramenta de storage; seed dos 12 blocos por UPSERT.
- Leitura pública em `/` por server function com cliente publishable (SSR-friendly) e SEO/head próprio da rota.
- Admin sob `_authenticated/` (gate gerenciado da integração); escritas por server functions autenticadas.
- Upload: componente reutilizável, caminho `{block_key}/{timestamp}-{arquivo}`, salva a URL pública no JSON do bloco.
- Schemas por bloco em um módulo compartilhado, para o formulário admin e a página pública usarem a mesma forma de dados (com fallback para o conteúdo padrão caso o banco esteja vazio).
- Cronômetro de bônus: âncora de início guardada em `sessionStorage`, contagem decrescente real.
