import type { BlockContent } from "./blocks";

const recipe = (id: string, title: string, time: string, ingredients: string) => ({
  image_url: `/images/af/receita-${id}.webp`,
  title,
  time,
  ingredients,
});

/** Conteúdo inicial da página. O que for salvo no painel tem prioridade. */
export const AIRFRYER_CONTENT: Record<string, BlockContent> = {
  af_timer: {
    label: "A oferta expira em",
    // Prazo único e real, igual para todos os visitantes. Quando acaba, o relógio fica zerado.
    deadline: "2026-12-30T02:01:06-03:00",
  },
  af_hero: {
    headline: "300 receitas para tirar sua Air Fryer *da batata com nugget*",
    subheadline: "Do café da manhã à sobremesa, com ingredientes de mercado. *Mais de 200 ficam prontas em até 20 minutos.*",
    pill: "📖 300 receitas + 🎁 5 bônus inclusos",
    image_url: "/images/af/topo.webp",
    cta_label: "QUERO MINHAS 300 RECEITAS",
    highlights: ["Acesso enviado no seu e-mail", "Pagamento 100% seguro", "7 dias de garantia"],
  },
  af_depoimentos: { title: "Veja o que estão falando do *Tudo na Air Fryer*", slides: [] },
  af_problema: {
    title: "Acontece aí *na sua casa também?*",
    items: [
      "Todo mês vão embora R$ 200, R$ 300, às vezes quase R$ 500 em delivery",
      "A Air Fryer fica de enfeite na cozinha",
      "Você tenta uma receita nova e ela nunca dá certo",
    ],
    closing: 'Sua Air Fryer faz <b style="color: #ffd2ad">MUITO MAIS</b> do que você imagina. Você está desperdiçando dinheiro todo mês.',
  },
  af_solucao: {
    title: "Abra, escolha e *ponha para assar*",
    text: "O *Tudo na Air Fryer* reúne 300 receitas em um e-book feito para a tela do celular. Toque em uma categoria ou no tempo que você tem, e a receita abre com foto, ingredientes, temperatura e passo a passo.",
    pages: [
      { image_url: "/images/af/pagina-cafe.webp", title: "Café da manhã e pães", text: "35 receitas" },
      { image_url: "/images/af/pagina-lanches.webp", title: "Lanches e petiscos", text: "50 receitas" },
      { image_url: "/images/af/pagina-frango.webp", title: "Frango", text: "50 receitas" },
      { image_url: "/images/af/pagina-carnes.webp", title: "Carnes", text: "40 receitas" },
      { image_url: "/images/af/pagina-legumes.webp", title: "Legumes e acompanhamentos", text: "40 receitas" },
      { image_url: "/images/af/pagina-refeicoes.webp", title: "Refeições completas", text: "35 receitas" },
      { image_url: "/images/af/pagina-sobremesas.webp", title: "Sobremesas", text: "30 receitas" },
      { image_url: "/images/af/pagina-tempo.webp", title: "Índice por tempo", text: "de 8 minutos em diante" },
    ],
    chips: ["📱 No celular", "💻 No computador", "📄 Em PDF, para guardar", "👆 Índice que abre com um toque"],
  },
  af_expert: {
    image_url: "/images/af/cozinha.webp",
    title: "Pensado para a cozinha de *todo dia*",
    text: "A ideia do Tudo na Air Fryer é simples: comida de verdade, sem ingrediente difícil e sem adivinhar o ponto.\nPor isso cada receita traz o tempo de preparo, os minutos no aparelho, a temperatura, o rendimento e como saber que está pronta.\nE todas começam com a Air Fryer fria: não precisa preaquecer.",
  },
  af_receitas: {
    title: "O que você vai *preparar*",
    text: "Do café da manhã à sobremesa. Veja 8 das *300 receitas*:",
    groups: [
      {
        title: "Lanches e petiscos",
        items: [
          recipe("036", "Coxinha de frango com mandioca", "35 min", "6 ingredientes"),
          recipe("045", "Pastel de queijo e orégano", "15 min", "4 ingredientes"),
        ],
      },
      {
        title: "Café da manhã",
        items: [
          recipe("001", "Pão de queijo de três ingredientes", "18 min", "3 ingredientes"),
          recipe("011", "Panqueca de banana e canela", "15 min", "5 ingredientes"),
        ],
      },
      {
        title: "Almoço e jantar",
        items: [
          recipe("095", "Frango à parmegiana", "30 min", "7 ingredientes"),
          recipe("159", "Contrafilé com manteiga de alho", "21 min", "4 ingredientes"),
        ],
      },
      {
        title: "Sobremesas",
        items: [
          recipe("271", "Brownie de chocolate", "20 min", "6 ingredientes"),
          recipe("272", "Banana caramelizada com canela", "12 min", "4 ingredientes"),
        ],
      },
    ],
    closing_title: "E ainda tem *muito mais*",
    closing: "Peixes, legumes, lasanha, escondidinho, bolos, pudim, pães e lanches para a lancheira.",
    cta_label: "QUERO AS 300 RECEITAS",
  },
  af_beneficios: {
    title: "Por que ter o *Tudo na Air Fryer*",
    items: [
      { icon: "dinheiro", title: "Menos delivery", text: "Tem arroz de ontem e um pouco de frango? Já dá um arroz de forno. A resposta para o jantar está no que você já tem." },
      { icon: "relogio", title: "Escolha pelo relógio", text: "72 receitas ficam prontas em até 15 minutos. No índice por tempo, você acha a que cabe no seu dia." },
      { icon: "ponto", title: "Sem adivinhar o ponto", text: "Tempo, temperatura e o sinal de que está pronto, receita por receita." },
    ],
  },
  af_bonus: {
    title: "5 bônus que *vão junto*",
    text: "Cardápio, temperos, molhos, sucos e limpeza. Todos já estão inclusos no seu pedido, sem pagar nada a mais.",
    items: [
      { image_url: "/images/af/bonus-1.webp", title: "Cardápio do Mês", text: "30 dias planejados, com listas de compras para 2 e 4 pessoas e um guia para guardar e aproveitar as sobras.", price_line: "Separado, custaria R$ 27" },
      { image_url: "/images/af/bonus-2.webp", title: "Mestre dos Temperos", text: "24 misturas e marinadas para frango, carne, porco, peixe, legumes e batata.", price_line: "Separado, custaria R$ 27" },
      { image_url: "/images/af/bonus-3.webp", title: "30 Molhos da Casa", text: "Cremosos, de tomate, com ervas e agridoces para acompanhar os pratos.", price_line: "Separado, custaria R$ 19" },
      { image_url: "/images/af/bonus-4.webp", title: "30 Sucos Naturais", text: "Verdes, cítricos, vermelhos e refrescantes para servir na hora.", price_line: "Separado, custaria R$ 17" },
      { image_url: "/images/af/bonus-5.webp", title: "Air Fryer Sempre Limpa", text: "Da limpeza depois do uso à gordura grudada, sem estragar o aparelho.", price_line: "Separado, custaria R$ 10" },
    ],
    // Os bônus ainda não são vendidos separados: o texto não pode afirmar um preço já cobrado.
    tag: "Grátis",
    cta_label: "QUERO TUDO ISSO",
  },
  af_instagram: {
    title: "Acompanhe as receitas no *Instagram*",
    image_url: "/images/af/emblema.webp",
    handle: "",
    name: "Tudo na Air Fryer",
    stats: "",
    bio: "",
    text: "",
    slides: [],
  },
  af_oferta: {
    image_url: "/images/af/mockup.webp",
    title: "Tudo na Air Fryer",
    items: [
      "Tudo na Air Fryer, com 300 receitas",
      "Bônus 1: Cardápio do Mês *(custaria R$ 27)*",
      "Bônus 2: Mestre dos Temperos *(custaria R$ 27)*",
      "Bônus 3: 30 Molhos da Casa *(custaria R$ 19)*",
      "Bônus 4: 30 Sucos Naturais *(custaria R$ 17)*",
      "Bônus 5: Air Fryer Sempre Limpa *(custaria R$ 10)*",
      "7 dias de garantia",
    ],
    total_label: "Valor total",
    total_price: "R$ 197",
    price_label: "Tudo isso por",
    price: "R$ 19,90",
    // Preço que passa a valer depois do prazo (troca feita à mão, no painel e na Zuptos).
    after_label: "depois da oferta",
    after_price: "R$ 97",
    price_note: "Pagamento único, no Pix ou no cartão",
    button_text: "SIM, QUERO MINHAS RECEITAS",
    // Vazio = botão "Abre em breve".
    button_url: "https://app.zuptos.com.br/checkout/237874ef83ba0fad",
    note: "📧 Você recebe o acesso no seu e-mail",
  },
  af_garantia: {
    title: "Garantia de *7 dias*",
    text: "Abra o material, escolha uma receita e veja se é para você. Se não gostar, peça o reembolso em até 7 dias depois da compra e devolvemos o seu dinheiro.",
    items: ["Compra segura", "Reembolso em até 7 dias", "Acesso por e-mail"],
  },
  af_faq: {
    title: "Perguntas *frequentes*",
    items: [
      { question: "Como recebo o material?", answer: "Pelo seu e-mail, depois que o pagamento é confirmado. O material é digital, em PDF, e nada é enviado pelos Correios." },
      { question: "Posso abrir no celular?", answer: "Sim. As páginas foram feitas no formato da tela do celular, e também abrem no tablet e no computador. Se quiser, você pode imprimir." },
      { question: "Serve para a minha Air Fryer?", answer: "As receitas foram calculadas para um aparelho de 4 litros. Em outros tamanhos, ajuste a quantidade no cesto e confira o ponto indicado em cada receita, porque os tempos são estimativas." },
      { question: "Preciso saber cozinhar?", answer: "Não. O passo a passo é curto e direto, e cada receita mostra como conferir se está pronta." },
      { question: "Os ingredientes são fáceis de achar?", answer: "Sim. São ingredientes de mercado, como frango, ovo, queijo, arroz, batata e banana. Muitas receitas trazem uma sugestão de troca." },
      { question: "Tem aviso para quem tem alergia?", answer: "Sim. As receitas indicam leite, ovo, glúten, amendoim, castanhas, soja, peixe e frutos do mar. Confira também o rótulo dos produtos que você usar." },
      { question: "Os bônus são pagos à parte?", answer: "Não. Os 5 bônus já estão inclusos no valor." },
    ],
    cta_label: "QUERO MINHAS 300 RECEITAS",
  },
  af_rodape: {
    text: "© 2026 Tudo na Air Fryer. Todos os direitos reservados. Produto digital. As imagens são ilustrativas. É proibida a reprodução ou distribuição não autorizada do material.",
  },
};
