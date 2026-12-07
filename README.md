# Vivendodeeletônicos

RESUMO DO RESULTADO ESPERADO:
Ao final desta execução, o projeto terá:
- Banco Supabase com tabela content_blocks (uma linha por bloco, conteúdo em JSON) e bucket de Storage vivendo-ovos-images (leitura pública, upload restrito a authenticated).
- Usuário administrador único via Supabase Auth (sem cadastro público), login em /admin/login, área protegida em /admin.
- Página pública em / com os 12 blocos abaixo, na ordem indicada, já com o conteúdo real (texto) extraído dos prints de referência, estilo visual: fundo bege/creme, títulos marrom/dourado com destaques em verde, botões CTA verdes arredondados, mobile-first.
- Admin TOTALMENTE FUNCIONAL: menu lateral com os 12 blocos, cada um abrindo um formulário real de edição (não placeholder) com todos os campos de texto do bloco editáveis, campos de lista com botão "Adicionar item" / "Remover" onde o bloco tiver múltiplos itens (bullets, bônus, planos, FAQ, slides do carrossel), e upload de imagem via arquivo (não link) em todo campo de imagem, com preview.
- Botão "Salvar alterações" em cada formulário do admin, gravando via UPSERT em content_blocks pelo block_key. Botão "Ver página" abrindo a página pública em nova aba.
- Botões de compra dos planos usam href="#" por enquanto.
- Cronômetro do bloco de bônus baseado em sessão (mesma lógica já usada no Tráfego Sem Frescura: contagem real por sessão, sem reset falso).

INSTRUÇÕES TÉCNICAS:

1. Banco de dados (Supabase):
- Se a tabela content_blocks não existir, criar com: id uuid primary key default gen_random_uuid(), block_key text unique not null, content jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now().
- Habilitar RLS. SELECT liberado para o papel anon. INSERT/UPDATE/DELETE liberados apenas para authenticated.
- Fazer UPSERT (por block_key, nunca duplicar) de uma linha para cada um dos 12 blocks abaixo, já com o content preenchido com o JSON de texto correspondente ao conteúdo descrito.

2. Storage:
- Criar bucket vivendo-ovos-images com leitura pública e upload restrito ao papel authenticated.
- Criar componente reutilizável de upload de imagem: seleciona arquivo local, envia pro bucket em caminho {block_key}/{timestamp}-{nome_arquivo}, recebe a URL pública, salva essa URL no campo correspondente do JSON, mostra preview da imagem atual com opção de trocar.

3. Autenticação do admin:
- Criar usuário único no Supabase Auth: email patricruan1@gmail.com, senha Ruan@12345. Desabilitar cadastro público de novos usuários.

4. Frontend — Login e admin:
- Rota /admin/login com email/senha via Supabase Auth (signInWithPassword), redireciona pra /admin. Erro exibe mensagem simples.
- Layout protegido /admin: sem sessão ativa redireciona pro login. Botão de logout.
- Menu lateral colapsável em mobile com os 12 blocos (nomes de exibição): Hero, Resultados, Quais Projetos, Para Quem, O Que Muda, Bônus, Planos, Compre Agora, Garantia, FAQ, Sobre o Criador, Rodapé.
- Cada item leva a /admin/blocos/[block_key] com formulário real:
  - Campos de texto simples (headline, subheadline, textos de apoio) como input/textarea editável.
  - Campos de lista (bullets, itens de bônus, planos, perguntas do FAQ, slides do carrossel) como lista repetível: cada item com seus campos próprios, botão "Adicionar item" no fim da lista e botão "Remover" em cada item.
  - Campos de imagem usando o componente de upload do item 2.
  - Botão "Salvar alterações" gravando via UPSERT em content_blocks. Feedback visual de sucesso/erro.
  - Botão "Ver página" no topo de cada tela, abrindo / em nova aba.

5. Frontend — Página pública (/), 12 seções em ordem, buscando conteúdo de content_blocks pelo block_key:

BLOCO 1 — hero:
Logo "vivendo de ovos" no topo (tipografia manuscrita/cursiva, cor marrom).
Headline: "Os projetos que os criadores experientes usam pra gastar menos e faturar mais com ovos!" — "gastar menos" e "faturar mais" em verde, resto marrom/dourado.
Subheadline: "🐣 Galinheiro, chocadeira, ração caseira e tudo mais que você precisa pra começar do zero!"
Imagem grande abaixo (upload — foto de galinheiro real).
Texto de apoio: "🐔 Você vai ter acesso a todos os projetos práticos pra começar com o que já tem em casa mesmo com pouco espaço e pouco dinheiro."
Botão CTA verde: "Como funciona os Projetos" (rolagem suave até o bloco de planos).

BLOCO 2 — resultados (CARROSSEL com navegação por dots, admin permite adicionar/remover slides):
Título: "✍️ Olha o resultado de quem já colocou os projetos em prática:"
Cada slide = card estilo print de WhatsApp: foto no topo (upload), balões de mensagem abaixo (fundo bege claro, hora no canto).
Slide 1, mensagens em sequência: "Nem acredito que só gastei R$ 15 com os pregos!! — 14:12" / "Que benção em!! — 14:17" / "só gasta dinheiro com galinheiro quem não tem acesso aos nossos projetos! — 14:17" / "Esses projetos são um OURO obrigado!!!! — 14:19" / "Vou partir para a chocadeira agora — 14:20".

BLOCO 3 — quais_projetos:
Título: "🐣 Quais projetos você vai ter acesso?"
Lista com ✅ verde: "Projeto Galinheiro Econômico" / "Projeto Chocadeira Caseira de Papelão" / "Chocadeira Caseira de Isopor" / "Bebedouro e Comedouro Econômico" / "Plano de Ração Econômica" / "Modelo de Venda + Precificação dos Ovos".

BLOCO 4 — para_quem:
Card branco, sombra leve.
Título: "🎯 Para quem são os Projetos do Vivendo de Ovos?"
Subtítulo: "Esses projetos foram feitos pra você que:"
Lista com ✔️ roxo/azulado: "Quer começar o seu negócio gastando o mínimo possível." / "Tem vontade de começar, mas não sabe por onde." / "Quer fazer tudo com o que tem em casa." / "Tem medo de errar como muita gente erra." / "Quer que o seu negócio com ovos realmente dê certo."

BLOCO 5 — o_que_muda:
Título: "O que muda quando você aplica os projetos"
Grade 2 colunas (mobile) com ícone + texto curto: "Para de comprar errado e gastar sem necessidade" / "Aprende a montar tudo com pouco espaço e pouco material" / "Sai do 'não sei por onde começar' pro primeiro projeto pronto" / "Aproveita o que já tem em casa em vez de comprar tudo pronto" / "Organiza sua criação pra vender os ovos direito" / "Começa pequeno, no seu ritmo, sem precisar de sítio ou galpão".

BLOCO 6 — bonus:
Banner amarelo: "BÔNUS EXCLUSIVOS! POR TEMPO LIMITADO!" com cronômetro real abaixo (sessão, HH:MM:SS, mesma lógica do Tráfego Sem Frescura).
Grade 2x2, fundo marrom/dourado/preto, imagem no topo de cada card (upload):
"BÔNUS 1: Galinheiro Milagroso de 5m²" — "Projeto prático para montar um galinheiro funcional em qualquer quintalzinho, usando material reciclado."
"BÔNUS 2: O Segredo da Ração Barata" — "O método prático pra reduzir drasticamente o gasto com ração."
"BÔNUS 3: Guia do Pintinho Saudável" — "Aprenda a evitar as mortes mais comuns de pintinhos e crie galinhas fortes desde o primeiro dia."
"BÔNUS 4: Comunidade Vivendo de Ovos" — "Acesso ao Grupo VIP com quem já vive de ovos e pessoas que estão começando do zero para compartilhar conhecimentos."
Rodapé do bloco: "🐣 Tudo isso sem custo adicional! Mas atenção: Bônus por tempo limitado!"

BLOCO 7 — planos:
Título: "💰 Valor dos Projetos Completos + Suporte" com "R$299,90" riscado.
Imagem do produto (upload, mockup).
Card Plano Básico: "Projetos Básicos" / "No Pix: R$12,90" / "O QUE VOCÊ TERÁ ACESSO:" ✅ "ACESSO IMEDIATO!" / "3 Projetos Básicos de Galinheiro" / "3 Projetos Básicos de Chocadeira" / "1 Projeto Básico de Comedouro" / "Passo a passo em vídeo." / "Garantia de 7 dias" / "🎁 BÔNUS: Surpresa" / "🎁 BÔNUS 1: Galinheiro Milagroso de 5m²" / "🎁 BÔNUS 2: O Segredo da Ração Barata" / "🎁 BÔNUS 3: Guia do Pintinho Saudável" / "🎁 BÔNUS 4: Comunidade Vivendo de Ovos". Botão verde: "Quero acesso ao básico" (href="#").
Card Plano Completo (selo "MAIS ESCOLHIDO"): "🏆 Projetos Completos" / "No Pix: R$37,90 ou 7x R$6,31" / "O QUE VOCÊ TERÁ ACESSO:" ✅ "Acesso imediato e vitalício a TODOS os projetos" / "+10 Projetos de Galinheiro com materiais recicláveis e diferentes espaços" / "+5 Projetos de Chocadeiras (do mais simples ao avançado)" / "+5 Projetos de Comedouros e Bebedouros Econômicos" / "Guia de seleção de galinhas Lucrativas!" / "Passo a passo completo em vídeo e Projetos" / "Guia de Precificação + Planilha pra calcular lucro" / "Método Vivendo de Ovos para transformar o quintal em renda" / "Suporte direto comigo!" / "Garantia de 30 dias" / "🎁 BÔNUS: Surpresa" / "🎁 BÔNUS 1: Galinheiro Milagroso de 5m²" / "🎁 BÔNUS 2: O Segredo da Ração Barata" / "🎁 BÔNUS 3: Guia do Pintinho Saudável" / "🎁 BÔNUS 4: Comunidade Vivendo de Ovos". Botão verde: "ACESSAR TODOS OS PROJETOS!" (href="#").

BLOCO 8 — compre_agora:
Título: "⬇️ Compre Agora e Receba Imediatamente!"
Texto: "Preencha seus dados corretamente e tenha acesso instantâneo ao Vivendo de Ovos e seus bônus exclusivos!"
3 passos numerados: "Passo 1: Insira suas informações corretamente." / "Passo 2: Realize o pagamento de forma 100% segura." / "Passo 3: Receba tudo imediatamente após a confirmação do pagamento!"
Aviso: "⚠️ Atenção! Certifique-se de preencher seu E-mail Corretamente Pois o acesso será enviado diretamente para você após a confirmação de compra."
Duas imagens abaixo (upload, prints de depoimento).
Botão verde: "Garantir Oportunidade" (href="#").

BLOCO 9 — garantia:
Selo "GARANTIA 14 DIAS" no topo (upload/ícone).
Título: "Satisfação garantida!"
Texto: "Você adquire agora o acesso ao vivendo de ovos pela CONDIÇÃO ESPECIAL de R$ 37,90 e TEM 14 DIAS PARA AVALIAR. Se por algum motivo você achar que este material não é para você, ou não vale o investimento, basta solicitar o reembolso você mesmo direto da plataforma. AGORA A DECISÃO DE MUDAR DE VIDA É SUA! Eu estou tirando todo o risco das suas mãos e colocando nas minhas. Faça sua inscrição agora mesmo e veja com seus próprios olhos."
Botão verde: "TESTAR AGORA" (href="#").

BLOCO 10 — faq (accordion expansível, admin permite adicionar/remover perguntas):
Título: "Ainda tem dúvidas?"
"Como recebo o acesso depois da compra?" → "Assim que a compra é confirmada, você recebe o acesso direto no seu e-mail (por isso é importante preencher certinho na hora da compra)."
"Funciona no celular?" → "Sim, todo o conteúdo pode ser acessado pelo celular, sem precisar de computador."
"Preciso ter experiência com criação de galinhas?" → "Não. Os projetos foram feitos pra quem tá começando do zero, com passo a passo simples."
"Preciso de muito espaço?" → "Não. Os projetos foram pensados pra quem tem só um cantinho de quintal."
"Quais materiais eu preciso?" → "A maioria dos projetos usa material simples ou reaproveitado, que você provavelmente já tem em casa."
"E se eu não gostar?" → "Você tem garantia pra pedir reembolso direto na plataforma, sem burocracia."

BLOCO 11 — sobre_criador:
Título: "Quem eu sou"
Foto (upload, redonda, estilo retrato).
Nome: "Seu Antônio"
Texto: "Prazer, sou o Seu Antônio. Crio galinha há mais de 30 anos. Quando comecei, não tinha nem ração pronta — fui aprendendo na marra, errando e ajustando no dia a dia. Hoje meu objetivo é diferente: quero encurtar o caminho de quem está começando agora, pra você não precisar passar pelos mesmos perrengues que eu passei. Foi por isso que juntei tudo que aprendi nesses projetos do Vivendo de Ovos."
Botão verde: "Garantir meu acesso agora" (href="#").

BLOCO 12 — footer:
Texto: "©Vivendo de Ovos - Todos os direitos reservados. Este material é registrado e protegido pela Lei de Direitos Autorais. A reprodução, distribuição ou compartilhamento não autorizado, total ou parcial, deste conteúdo, sem a devida permissão, está sujeito às penalidades previstas na Lei nº9.610/98. Aviso Legal: Qualquer uso indevido do material, incluindo revenda não autorizada, reprodução ou distribuição sem consentimento, poderá resultar em sanções legais e medidas judiciais cabíveis."

REGRA DE BANCO DE DADOS (OBRIGATÓRIA): nunca usar DROP + CREATE em tabelas existentes. Qualquer alteração de estrutura deve ser feita com ALTER TABLE ou migração. Qualquer gravação de dado deve usar UPSERT, nunca sobrescrever ou apagar dados existentes sem necessidade.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://crochedozeroaoencanto.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d3490747-af55-4768-8486-e1469c722d85).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
