# Editor visual da página de vendas (Admin)

Nova área no painel: **"🎨 Editor Visual"**, com abas Cores, Fontes, Textos, Estilos e Pré-visualização. Nada da página de vendas é removido nem tem conteúdo alterado automaticamente; sem personalização salva, ela fica exatamente como hoje.

## O que o administrador vai ter

**🎨 Cores**
- 14 controles (principal, secundária, terciária, destaque, títulos, textos, textos secundários, botões, texto dos botões, fundo, fundo das seções, cards, bordas, links).
- Cada um com seletor visual, campo HEX e botão "Restaurar padrão".
- 12+ paletas prontas (Azul profissional, Azul premium, Azul escuro + dourado, Preto + dourado, Preto + vermelho, Preto + branco, Verde + branco, Verde + preto, Roxo + branco, Laranja + preto, Vermelho + branco, Azul + amarelo, e a "Original Vivendo de Ovos"). Um clique aplica todas as cores; depois cada cor pode ser ajustada.

**🔤 Fontes**
- Escolha de fonte para Títulos, Subtítulos, Textos, Botões e Destaques, entre as 15 pedidas (Inter, Poppins, Montserrat, Roboto, Open Sans, Lato, Oswald, Raleway, Nunito, Playfair Display, Bebas Neue, Archivo, Manrope, DM Sans, Merriweather) + as atuais. Cada opção aparece escrita na própria fonte.

**🖌️ Estilos**
- Para títulos, subtítulos, textos e botões: tamanho da fonte, peso (300–900), altura da linha e espaçamento entre letras, com controles deslizantes.

**✏️ Textos (edição direto na página)**
- A página aparece dentro do editor; ao passar o mouse sobre um texto editável ele ganha contorno indicando que pode ser editado.
- Clique para editar no lugar. Selecionando um trecho (ex.: "melhores fornecedores") aparece uma barra flutuante; o botão direito abre um menu com: negrito, itálico, sublinhado, tachado, cor, cor de fundo/destaque, tamanho, fonte, alinhamento, espaçamento e remover formatação.
- Atalhos Ctrl+B, Ctrl+I, Ctrl+U.
- Funciona nos textos principais de todos os blocos (títulos, subtítulos, parágrafos, itens de listas, perguntas/respostas, botões). Os formulários atuais por bloco continuam existindo.

**👁️ Pré-visualização**
- Página inteira com as mudanças, alternando entre celular e computador.

**Salvar / Desfazer**
- Barra fixa com Salvar alterações, Desfazer, Refazer e Restaurar padrão. Tudo aparece na hora na pré-visualização e só vai ao ar ao salvar; fica guardado mesmo após fechar a página.

## Detalhes técnicos

- Tema salvo como mais uma linha em `content_blocks` (`block_key = "theme"`: cores, fontes, estilos) — sem tabela nova; leitura pública já existente.
- Cores/fontes aplicadas via variáveis CSS (`--brand-*` + novas variáveis de título/texto/botão/card/borda/link) injetadas na raiz da página; seções passam a usar essas variáveis com fallback para os valores atuais.
- Fontes Google carregadas sob demanda por `<link>` apenas das famílias em uso.
- Texto formatado guardado como HTML restrito (b, i, u, s, span com style limitado) e sanitizado na renderização; textos sem formatação continuam funcionando, inclusive o destaque atual com `*asteriscos*`.
- Edição inline: as seções recebem um modo "editável" (contentEditable + toolbar) usado só dentro do editor; a página pública não muda de comportamento.
- Histórico de desfazer/refazer em memória (pilha de estados); "Salvar" grava tema + blocos alterados pelas funções autenticadas existentes.
