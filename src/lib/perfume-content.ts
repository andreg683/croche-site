import hero from '@/assets/perfumes-hero.jpg.asset.json';
import material from '@/assets/perfumes-material.jpg.asset.json';
import imported from '@/assets/perfumes-importados.jpg.asset.json';
import national from '@/assets/perfumes-nacionais.jpg.asset.json';
import niche from '@/assets/perfumes-nicho.jpg.asset.json';
import designer from '@/assets/perfumes-designer.jpg.asset.json';
import inspired from '@/assets/perfumes-contratipos.jpg.asset.json';
import other from '@/assets/perfumes-outras.jpg.asset.json';
import whatsappBonus from '@/assets/bonus-whatsapp.png.asset.json';
import instagramBonus from '@/assets/bonus-instagram.webp.asset.json';
import calculatorBonus from '@/assets/bonus-calculadora.png.asset.json';
import actionBonus from '@/assets/bonus-plano-30-dias.webp.asset.json';

export const PERFUME_CONTENT = {
  hero: {
    logo_text: '100 Fornecedores de Perfumes',
    headline: '100 Fornecedores de *Perfumes*',
    subheadline: 'Descubra novos fornecedores e novas possibilidades para começar a revender. Importados, nacionais, nicho e designer: contatos reunidos em um só lugar para você pesquisar e comparar.',
    highlights: ['100 fornecedores', 'Diferentes categorias', 'Acesso digital'],
    image_url: hero.url,
    cta_label: 'QUERO ACESSAR OS 100 FORNECEDORES!',
    cta_note: 'Acesso por e-mail após a confirmação do pagamento.',
  },
  para_quem: {
    title: 'Encontrar fornecedores não precisa ser uma *caça ao tesouro.*',
    questions: ['Você perde horas buscando contatos na internet?', 'Quer começar a revender perfumes, mas não sabe por onde procurar?', 'Encontra informações espalhadas e tem dificuldade para comparar?', 'Já vende e quer conhecer novos fornecedores para ampliar suas opções?'],
    closing: 'Troque a busca espalhada por um ponto de partida organizado. *100 contatos. Mais possibilidades para pesquisar.*',
  },
  quais_projetos: {
    title: 'Diferentes categorias. *Mais possibilidades.*',
    text: 'Conheça as categorias presentes no material e explore opções que fazem sentido para a sua revenda.',
    cards: [
      { title: 'Importados', text: 'Explore fornecedores de fragrâncias internacionais.', image_url: imported.url },
      { title: 'Nacionais', text: 'Pesquise opções de perfumaria nacional.', image_url: national.url },
      { title: 'Nicho', text: 'Conheça opções de fragrâncias com propostas distintas.', image_url: niche.url },
      { title: 'Designer', text: 'Explore a categoria de perfumes designer.', image_url: designer.url },
      { title: 'Contratipos', text: 'Pesquise alternativas de fragrâncias inspiradas.', image_url: inspired.url },
      { title: 'Outras categorias', text: 'Descubra outras opções presentes no material.', image_url: other.url },
    ],
    note: 'Imagens ilustrativas. Categorias, disponibilidade, preços e condições variam por fornecedor. A lista não representa certificação de originalidade nem vínculo oficial com marcas.',
  },
  solucao: {
    title: 'Tudo organizado para você *economizar tempo.*',
    text: 'Você recebe uma lista digital com 100 fornecedores de perfumes. Em vez de começar sua busca do zero, tenha contatos reunidos para pesquisar produtos, comparar condições e avaliar suas próximas compras.',
    image_url: material.url,
    image_caption: 'Capa ilustrativa do material digital. Não inclui perfumes físicos.',
    benefits: ['Lista com 100 fornecedores', 'Variedade de categorias', 'Contatos em um único material', 'Mais facilidade para pesquisar e comparar'],
  },
  bonus: {
    title: 'MAS NÃO É SÓ UMA LISTA DE FORNECEDORES... VOCÊ TAMBÉM VAI RECEBER *4 BÔNUS EXCLUSIVOS!*',
    subtitle: 'Além dos 100 fornecedores de perfumes, você recebe materiais complementares para ajudar a divulgar seus produtos, organizar sua revenda e calcular seus preços.',
    items: [
      { tag: 'BÔNUS 01', icon: 'celular', image_url: whatsappBonus.url, title: 'KIT WHATSAPP QUE VENDE', text: '30 mensagens prontas para facilitar sua divulgação, apresentar perfumes aos clientes, despertar interesse e ajudar nas conversas de venda.' },
      { tag: 'BÔNUS 02', icon: 'celular', image_url: instagramBonus.url, title: 'INSTAGRAM PARA PERFUMARIA', text: '30 dias de conteúdo com ideias para publicações, legendas e Reels para ajudar você a movimentar seu perfil e divulgar seus perfumes.' },
      { tag: 'BÔNUS 03', icon: 'calculadora', image_url: calculatorBonus.url, title: 'CALCULADORA DE PREÇO E MARGEM', text: 'Descubra seus custos, calcule preços de venda e visualize sua margem estimada para tomar decisões melhores na hora de revender.' },
      { tag: 'BÔNUS 04', icon: 'calendario', image_url: actionBonus.url, title: 'PLANO DE AÇÃO DE 30 DIAS', text: 'Um roteiro para organizar sua jornada: pesquisar fornecedores, selecionar produtos, preparar sua divulgação e estruturar sua revenda passo a passo.' },
    ],
    footer_text: 'VOCÊ RECEBE MUITO MAIS DO QUE UMA LISTA DE CONTATOS!',
    footer_description: 'São 4 materiais complementares para ajudar você a transformar a pesquisa de fornecedores em uma jornada mais organizada de divulgação e revenda.',
    cta_label: 'QUERO GARANTIR MEUS 4 BÔNUS AGORA!',
  },
  o_que_muda: {
    title: 'Imagine ter *100 opções* em um único lugar.',
    before_title: 'PROCURANDO POR CONTA PRÓPRIA',
    before: ['Começar cada pesquisa do zero', 'Guardar contatos em vários lugares', 'Ter poucas opções para comparar'],
    after_title: 'COM A LISTA EM MÃOS',
    after: ['100 fornecedores reunidos', 'Diferentes categorias para explorar', 'Um ponto de partida para sua pesquisa'],
    note: 'Você escolhe os fornecedores e negocia diretamente com eles. Avalie reputação, procedência, custos e condições antes de comprar. A lista não garante vendas nem lucro.',
  },
  planos: {
    title: 'Seu próximo passo começa *aqui.*',
    subtitle: 'Escolha seu acesso à lista de fornecedores. Pesquise, compare e encontre possibilidades para a sua revenda.',
    plans: [
      { name: 'Plano Completo', badge: 'ACESSO COMPLETO', description: '100 fornecedores de perfumes + 4 bônus exclusivos para organizar e divulgar sua revenda.', image_url: material.url, price: 'R$ 37,90', price_note: 'no Pix ou em até 8x de R$ 5,51', access_title: 'PRODUTO PRINCIPAL', items: ['Lista com 100 fornecedores de perfumes, incluindo fornecedores de perfumes nacionais, importados, designer e de nicho.', 'Contatos reunidos em um material digital para pesquisar e comparar opções', 'Acesso por e-mail após a confirmação do pagamento', 'Garantia de 7 dias'], bonus_block_key: 'bonus', bonus_title: '4 BÔNUS EXCLUSIVOS DO PLANO COMPLETO', offer_highlight: 'NO PLANO COMPLETO, VOCÊ LEVA OS 100 FORNECEDORES + OS 4 BÔNUS EXCLUSIVOS!', button_text: 'QUERO MEU ACESSO COMPLETO!', button_url: 'https://pay.kiwify.com.br/bTyfOE0' },
      { name: 'Plano Básico', badge: '', description: 'A opção básica de acesso à lista de fornecedores.', image_url: '', price: 'R$ 12,90', price_note: 'no Pix', access_title: 'SEU ACESSO', items: ['Lista com 100 fornecedores de perfumes', 'Contatos reunidos em um material digital', 'Acesso por e-mail após a confirmação do pagamento', 'Garantia de 7 dias'], button_text: 'QUERO O PLANO BÁSICO', button_url: 'https://pay.kiwify.com.br/I7vlagr' },
    ],
  },
  sobre_criador: {
    title: 'Ainda tem dúvidas? *Veja como funciona.*',
    items: [
      { question: 'O que vou receber?', answer: 'Uma lista digital organizada com 100 fornecedores de perfumes. Você está comprando acesso ao material, não perfumes físicos.' },
      { question: 'Quais categorias estão na lista?', answer: 'Perfumes importados, nacionais, de nicho, designer, contratipos e outras categorias presentes no material. Cada fornecedor tem seu próprio catálogo.' },
      { question: 'Como recebo o acesso?', answer: 'O acesso é enviado ao e-mail informado na compra após a confirmação do pagamento. Confira seu e-mail antes de finalizar.' },
    ],
  },
  faq: {
    title: 'Perguntas *frequentes.*',
    items: [
      { question: 'Posso pesquisar fornecedores para revenda?', answer: 'Sim. Use a lista como ponto de partida para comparar produtos e condições. Você avalia cada fornecedor e negocia diretamente com ele.' },
      { question: 'Preciso ter uma loja física?', answer: 'Não para consultar a lista. Para comprar, verifique com cada fornecedor suas condições e eventuais exigências.' },
      { question: 'Já vendo perfumes. Também posso aproveitar?', answer: 'Sim. O material reúne opções para quem quer pesquisar novos contatos e ampliar suas possibilidades de compra.' },
      { question: 'Os fornecedores têm as mesmas condições?', answer: 'Não. Preços, pedidos mínimos, disponibilidade, entrega e formas de pagamento variam. Confirme tudo diretamente com cada fornecedor.' },
      { question: 'Vou ter lucro garantido?', answer: 'Não. Vendas e lucro dependem dos custos, dos produtos, da demanda e da sua divulgação. A lista organiza contatos, mas não garante resultados.' },
      { question: 'E se o material não for para mim?', answer: 'Você tem 7 dias de garantia em ambos os planos. Solicite o reembolso pela plataforma de pagamento dentro desse prazo.' },
    ],
  },
  garantia: { badge_text: 'GARANTIA DE 7 DIAS', badge_image_url: '', title: 'Conheça o material com tranquilidade.', text: 'Você tem 7 dias após a compra para avaliar o conteúdo. Se não for para você, solicite o reembolso diretamente pela plataforma de pagamento. A garantia vale para os dois planos.', trust_items: ['Pagamento pela Kiwify', 'Acesso por e-mail', '7 dias nos dois planos'], cta_label: 'QUERO ESCOLHER MEU ACESSO!' },
  fechamento: { title: 'Seu próximo passo no mercado de perfumes *pode começar aqui.*', text: 'Tenha 100 opções de fornecedores reunidas em um só lugar e comece a explorar novas possibilidades para sua revenda.', cta_label: 'QUERO GARANTIR MEU ACESSO AGORA!', note: 'Produto digital · Acesso por e-mail · Garantia de 7 dias' },
  footer: { text: '© 100 Fornecedores de Perfumes. Todos os direitos reservados. Produto digital; perfumes e capas nas imagens são ilustrativos. Não inclui produtos físicos. A lista reúne contatos para pesquisa e não garante vendas, lucro, autenticidade dos produtos ou condições comerciais. Avalie a reputação e a procedência diretamente com cada fornecedor. É proibida a reprodução ou distribuição não autorizada do material.' },
  resultados: { title: '', slides: [] },
  compre_agora: { title: 'Receba seu acesso por e-mail', text: 'Confira seus dados e escolha seu plano.', steps: [{ text: 'Informe seu e-mail corretamente.' }, { text: 'Conclua o pagamento.' }, { text: 'Receba o acesso após a confirmação.' }], images: [], warning: '', cta_label: 'VER OS PLANOS' },
};