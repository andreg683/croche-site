import main from '@/assets/croche-main.webp.asset.json';
import kit from '@/assets/croche-kit.webp.asset.json';
import stitches from '@/assets/croche-pontos.webp.asset.json';
import practice from '@/assets/croche-pratica.webp.asset.json';
import colors from '@/assets/croche-combinacoes.webp.asset.json';
import { CHECKOUT_LINKS } from './checkout-links';

export const CROCHET_CONTENT = {
  hero: {
    logo_text: '301 Receitas de Bolsas de Crochê',
    headline: 'Tenha acesso a mais de *301 receitas* diferentes de *bolsas de crochê* para fazer sua primeira bolsa, oferecer novos modelos às suas clientes e trabalhar de casa para faturar *até R$ 5 mil por mês*.',
    subheadline: 'Escolha sua próxima bolsa entre as 301 Receitas de Bolsas de Crochê. Encontre um modelo para usar, presentear ou fazer por encomenda e acompanhe a receita enquanto tece.',
    highlights: ['301 receitas','Bolsas de crochê','Material digital'],
    image_url: '/images/croche-hero.webp',
    cta_label: 'QUERO VER OS PLANOS',
    cta_note: 'Acesso por e-mail após a confirmação do pagamento.',
  },
  para_quem: {
    title: 'Salvou a foto de uma bolsa linda, *mas cadê a receita?*',
    questions: [],
    closing: 'Você encontra um modelo que adoraria fazer, salva a foto e depois passa um tempão procurando as instruções. Com as 301 receitas reunidas em uma coleção, você pode escolher a bolsa e começar a tecer com a receita à mão.',
  },
  quais_projetos: {
    title: 'Qual vai ser o destino *da sua próxima bolsa?*',
    text: 'Conheça o básico, pratique com calma e explore a criatividade do trabalho artesanal.',
    cards: [
      { title: 'Para usar', text: 'Escolha um modelo pensando no que você carrega no dia a dia e nas cores que gosta de vestir.', image_url: stitches.url },
      { title: 'Para presentear', text: 'Faça uma bolsa na cor favorita de quem vai receber o presente.', image_url: practice.url },
      { title: 'Para vender', text: 'Escolha modelos que combinem com suas clientes e amplie as opções que você faz por encomenda.', image_url: colors.url },
      { title: 'Para personalizar', text: 'Escolha uma receita e dê seu toque à bolsa com suas cores favoritas e uma alça do seu jeito.', image_url: '/images/croche-personalizar.webp' },
    ],
    note: 'Imagens ilustrativas. O aprendizado depende da prática e do ritmo de cada pessoa. Agulhas, linhas e peças físicas não estão incluídas.',
  },
  solucao: {
    title: '301 Receitas de *Bolsas de Crochê*',
    text: 'Uma coleção digital para consultar da escolha do modelo ao acabamento da peça. Abra a receita da bolsa que quer fazer e volte a ela sempre que precisar conferir uma medida ou uma etapa da montagem.',
    image_url: main.url,
    image_caption: 'Representação ilustrativa do material. Você recebe um material digital, não um livro físico.',
    benefits: ['Escolha do modelo','Medidas da peça','Montagem da bolsa','Acabamento'],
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
    title: 'Da inspiração *à bolsa pronta*',
    before_title: 'QUANDO VOCÊ SÓ TEM A FOTO',
    before: ['Salva o modelo','Tenta identificar os pontos','Procura as instruções'],
    after_title: 'COM A RECEITA EM MÃOS',
    after: ['Escolhe a bolsa','Confere as medidas','Segue as etapas enquanto tece'],
    note: 'Aprender uma habilidade exige prática. Cada pessoa tem seu próprio ritmo; o material não promete resultados ou renda garantida.',
  },
  planos: {
    title: 'Escolha como você quer *começar.*',
    subtitle: 'O material principal no Plano Básico ou o material acompanhado dos quatro bônus no Plano Completo.',
    plans: [
      { name: 'Plano Completo', badge: 'MAIS COMPLETO', description: 'Seu guia de crochê para iniciantes acompanhado de quatro materiais complementares.', image_url: kit.url, price: 'R$ 37,90', price_note: 'no Pix', access_title: 'PRODUTO PRINCIPAL', items: ['301 Receitas de Bolsas de Crochê'], bonus_block_key: 'bonus', bonus_title: '4 BÔNUS EXCLUSIVOS DO PLANO COMPLETO', offer_highlight: 'NO PLANO COMPLETO, VOCÊ LEVA O 301 RECEITAS DE BOLSAS DE CROCHÊ + OS 4 BÔNUS EXCLUSIVOS!', button_text: 'QUERO MINHAS 301 RECEITAS', button_url: CHECKOUT_LINKS.complete },
      { name: 'Plano Básico', badge: '', description: 'O primeiro passo para aprender crochê do zero.', image_url: main.url, price: 'R$ 13,90', price_note: 'no Pix', access_title: 'SEU ACESSO', items: ['301 Receitas de Bolsas de Crochê'], button_text: 'QUERO MINHAS 301 RECEITAS', button_url: CHECKOUT_LINKS.basic },
    ],
  },
  sobre_criador: {
    title: 'Como usar *sua coleção*',
    items: [
      { question: 'Escolha a bolsa', answer: 'Pense em quem vai usar a peça e selecione o modelo.' },
      { question: 'Separe os materiais', answer: 'Leia a receita inteira e deixe à mão o que vai usar.' },
      { question: 'Comece a tecer', answer: 'Siga as instruções e consulte a receita durante a montagem e o acabamento.' },
    ],
  },
  faq: {
    title: 'Perguntas *frequentes.*',
    items: [
      { question: 'Preciso conhecer os pontos básicos?', answer: 'Conhecer os pontos básicos ajuda a acompanhar as receitas. Se estiver começando, leia as instruções e escolha um modelo com pontos que você já praticou.' },
      { question: 'O material é digital ou físico?', answer: 'É um material digital. Não enviamos livros impressos, agulhas, linhas ou peças de crochê. As imagens são representações ilustrativas dos materiais.' },
      { question: 'Como recebo meu acesso?', answer: 'Após a confirmação do pagamento, você recebe o acesso no e-mail informado na compra. Confira seus dados antes de finalizar.' },
      { question: 'O que encontro na coleção principal?', answer: 'Você recebe 301 receitas de bolsas de crochê em formato digital para escolher modelos e consultar as instruções enquanto faz cada peça.' },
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
