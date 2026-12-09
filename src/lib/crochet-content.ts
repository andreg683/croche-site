import main from '@/assets/croche-main.webp.asset.json';
import kit from '@/assets/croche-kit.webp.asset.json';
import stitches from '@/assets/croche-pontos.webp.asset.json';
import practice from '@/assets/croche-pratica.webp.asset.json';
import colors from '@/assets/croche-combinacoes.webp.asset.json';
import { CHECKOUT_LINKS } from './checkout-links';

export const CROCHET_CONTENT = {
  hero: {
    logo_text: '301 Receitas de Bolsas de Crochê',
    headline: 'Transforme Fios em uma Fonte de Renda: Aprenda a Criar Peças Lindas de Crochê para *Faturar até R$ 5 Mil por Mês* Trabalhando de Casa',
    subheadline: 'Aprenda crochê do zero e descubra o que você pode criar com suas próprias mãos. Um guia visual e passo a passo para aprender os pontos básicos, desenvolver suas habilidades e começar a criar lindas peças de crochê.',
    highlights: ['Para iniciantes', 'Aprendizado visual', 'Material digital'],
    image_url: '/images/croche-hero.webp',
    cta_label: 'QUERO APRENDER CROCHÊ',
    cta_note: 'Acesso por e-mail após a confirmação do pagamento.',
  },
  para_quem: {
    title: 'Todo começo pode ser *mais simples.*',
    questions: ['Quer aprender crochê, mas não sabe por onde começar?', 'Nunca segurou uma agulha de crochê e quer conhecer os primeiros pontos?', 'Prefere aprender com orientações visuais e passo a passo?', 'Quer dedicar um tempo a uma habilidade artesanal e criar com suas próprias mãos?'],
    closing: 'Comece pelo básico e avance com prática, no seu ritmo. *Um ponto de cada vez.*',
  },
  quais_projetos: {
    title: 'Do primeiro ponto às *novas possibilidades.*',
    text: 'Conheça o básico, pratique com calma e explore a criatividade do trabalho artesanal.',
    cards: [
      { title: 'Pontos básicos', text: 'Seu ponto de partida para conhecer a agulha, a linha e os primeiros movimentos.', image_url: stitches.url },
      { title: 'Prática passo a passo', text: 'Desenvolva suas habilidades com atenção aos pontos e às texturas.', image_url: practice.url },
      { title: 'Cores e criatividade', text: 'Explore possibilidades para dar personalidade às suas criações.', image_url: colors.url },
    ],
    note: 'Imagens ilustrativas. O aprendizado depende da prática e do ritmo de cada pessoa. Agulhas, linhas e peças físicas não estão incluídas.',
  },
  solucao: {
    title: 'Seu guia para aprender *do zero.*',
    text: '301 Receitas de Bolsas de Crochê é um material visual e passo a passo para quem deseja começar, mesmo sem experiência. Conheça os pontos básicos, pratique os movimentos e desenvolva suas habilidades para criar peças artesanais.',
    image_url: main.url,
    image_caption: 'Representação ilustrativa do material. Você recebe um material digital, não um livro físico.',
    benefits: ['Orientações para iniciantes', 'Ensino dos pontos básicos', 'Aprendizado visual e passo a passo', 'Prática no seu próprio ritmo'],
  },
  bonus: {
    title: 'SEUS BÔNUS *ESTÃO AQUI!*',
    subtitle: 'No Plano Completo, você recebe o material principal e estes quatro materiais complementares para explorar novas possibilidades no crochê.',
    items: [
      { tag: 'BÔNUS 01', icon: 'livro', image_url: '/images/bonus-01.webp', title: 'DO CROCHÊ À VENDA', text: 'Um guia prático para quem deseja transformar o aprendizado do crochê em uma oportunidade de comercializar suas próprias peças.' },
      { tag: 'BÔNUS 02', icon: 'calculadora', image_url: '/images/bonus-02.webp', title: 'CALCULADORA E GUIA DE PRECIFICAÇÃO', text: 'Um material para ajudar a calcular os custos de produção e entender como definir preços para suas peças artesanais.' },
      { tag: 'BÔNUS 03', icon: 'livro', image_url: '/images/bonus-03.webp', title: 'GUIA DE FOTOS DE DIVULGAÇÃO', text: 'Aprenda a fotografar suas bolsas de crochê, da escolha da luz e do fundo ao melhor ângulo para mostrar os detalhes de cada peça. Você também recebe 100 fotos prontas para usar nas suas divulgações.', plan_text: 'Aprenda a fotografar suas bolsas + 100 fotos prontas para divulgar.' },
      { tag: 'BÔNUS 04', icon: 'presente', image_url: '/images/bonus-04.webp', title: 'GUIA DAS COMBINAÇÕES PERFEITAS DE CORES', text: 'Um guia visual para aprender a combinar cores e criar peças de crochê mais harmoniosas.' },
    ],
    footer_text: 'SEU APRENDIZADO GANHA NOVAS POSSIBILIDADES NO PLANO COMPLETO.',
    footer_description: 'O 301 Receitas de Bolsas de Crochê e os quatro bônus, reunidos em um acesso digital.',
    cta_label: 'QUERO O PLANO COMPLETO',
  },
  o_que_muda: {
    title: 'Um novo olhar para *o que suas mãos podem criar.*',
    before_title: 'ANTES DE COMEÇAR',
    before: ['Não saber por onde iniciar', 'Ter dúvidas sobre os pontos básicos', 'Querer criar, mas ainda não conhecer a técnica'],
    after_title: 'COM UM GUIA PARA PRATICAR',
    after: ['Ter um ponto de partida organizado', 'Conhecer os movimentos e praticar os pontos', 'Explorar sua criatividade com novas habilidades'],
    note: 'Aprender uma habilidade exige prática. Cada pessoa tem seu próprio ritmo; o material não promete resultados ou renda garantida.',
  },
  planos: {
    title: 'Escolha como você quer *começar.*',
    subtitle: 'O material principal no Plano Básico ou o material acompanhado dos quatro bônus no Plano Completo.',
    plans: [
      { name: 'Plano Completo', badge: 'MAIS COMPLETO', description: 'Seu guia de crochê para iniciantes acompanhado de quatro materiais complementares.', image_url: kit.url, price: 'R$ 37,90', price_note: 'no Pix', access_title: 'PRODUTO PRINCIPAL', items: ['301 Receitas de Bolsas de Crochê'], bonus_block_key: 'bonus', bonus_title: '4 BÔNUS EXCLUSIVOS DO PLANO COMPLETO', offer_highlight: 'NO PLANO COMPLETO, VOCÊ LEVA O 301 RECEITAS DE BOLSAS DE CROCHÊ + OS 4 BÔNUS EXCLUSIVOS!', button_text: 'QUERO APRENDER CROCHÊ COM O PLANO COMPLETO', button_url: CHECKOUT_LINKS.complete },
      { name: 'Plano Básico', badge: '', description: 'O primeiro passo para aprender crochê do zero.', image_url: main.url, price: 'R$ 13,90', price_note: 'no Pix', access_title: 'SEU ACESSO', items: ['301 Receitas de Bolsas de Crochê'], button_text: 'QUERO APRENDER CROCHÊ', button_url: CHECKOUT_LINKS.basic },
    ],
  },
  sobre_criador: {
    title: 'Aprenda com calma. *Crie no seu ritmo.*',
    items: [
      { question: 'Por onde começo?', answer: 'Comece pelas orientações iniciais e pelos pontos básicos do guia. Reserve um tempo para praticar cada movimento antes de avançar.' },
      { question: 'O que preciso para praticar?', answer: 'Agulha e linha de crochê adequadas ao seu trabalho. Os materiais físicos são adquiridos separadamente e não acompanham o material.' },
      { question: 'Como posso evoluir?', answer: 'Pratique com regularidade e retome as orientações sempre que precisar. Seu desenvolvimento acontece no seu próprio ritmo.' },
    ],
  },
  faq: {
    title: 'Perguntas *frequentes.*',
    items: [
      { question: 'Posso começar sem experiência em crochê?', answer: 'Sim. 301 Receitas de Bolsas de Crochê foi pensado para iniciantes e apresenta orientações visuais e passo a passo desde os pontos básicos.' },
      { question: 'O material é digital ou físico?', answer: 'É um material digital. Não enviamos livros impressos, agulhas, linhas ou peças de crochê. As imagens são representações ilustrativas dos materiais.' },
      { question: 'Como recebo meu acesso?', answer: 'Após a confirmação do pagamento, você recebe o acesso no e-mail informado na compra. Confira seus dados antes de finalizar.' },
      { question: 'O que encontro no guia principal?', answer: 'Orientações visuais e passo a passo para começar no crochê, aprender os pontos básicos e desenvolver suas habilidades com a prática.' },
      { question: 'Os quatro bônus estão nos dois planos?', answer: 'Não. O Plano Básico inclui somente o 301 Receitas de Bolsas de Crochê. Os quatro bônus são exclusivos do Plano Completo.' },
      { question: 'Tenho garantia?', answer: 'Sim. Você tem 7 dias de garantia nos dois planos. Se o material não for para você, solicite o reembolso pela plataforma de pagamento dentro desse prazo.' },
    ],
  },
  garantia: { badge_text: 'GARANTIA DE 7 DIAS', badge_image_url: '', title: 'Conheça o material com tranquilidade.', text: 'Você tem 7 dias após a compra para avaliar o conteúdo. Se não for para você, solicite o reembolso diretamente pela plataforma de pagamento. A garantia vale para os dois planos.', trust_items: ['Pagamento pela Kiwify', 'Acesso por e-mail', '7 dias nos dois planos'], cta_label: 'QUERO APRENDER CROCHÊ' },
  fechamento: { title: 'Seu primeiro ponto pode ser *um novo começo.*', text: 'Comece a aprender crochê com um guia visual e passo a passo. Explore uma nova habilidade e descubra possibilidades para criar com suas próprias mãos.', cta_label: 'QUERO APRENDER CROCHÊ', note: 'Produto digital · Acesso por e-mail · Garantia de 7 dias' },
  footer: { text: '© 301 Receitas de Bolsas de Crochê. Todos os direitos reservados. Produto digital. Capas, livros e peças nas imagens são representações ilustrativas. Não inclui livros impressos, agulhas, linhas ou peças físicas. O aprendizado depende da prática de cada pessoa e não há garantia de resultados ou renda. É proibida a reprodução ou distribuição não autorizada do material.' },
  resultados: { title: '', slides: [] },
  compre_agora: { title: 'Receba seu acesso por e-mail', text: 'Confira seus dados e escolha seu plano.', steps: [{ text: 'Informe seu e-mail corretamente.' }, { text: 'Conclua o pagamento.' }, { text: 'Receba o acesso após a confirmação.' }], images: [], warning: '', cta_label: 'VER OS PLANOS' },
};
