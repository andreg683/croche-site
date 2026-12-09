-- Novos textos da página (o título principal / headline NÃO muda).
-- Só altera os campos indicados; preços, ofertas, bônus, pop-up e links ficam iguais.

UPDATE public.content_blocks SET content = content || '{"subheadline":"Escolha sua próxima bolsa entre as 301 Receitas de Bolsas de Crochê. Encontre um modelo para usar, presentear ou fazer por encomenda e acompanhe a receita enquanto tece.","cta_label":"QUERO VER OS PLANOS","highlights":["301 receitas","Bolsas de crochê","Material digital"]}'::jsonb WHERE block_key = 'hero';

UPDATE public.content_blocks SET content = content || '{"title":"Salvou a foto de uma bolsa linda, *mas cadê a receita?*","questions":[],"closing":"Você encontra um modelo que adoraria fazer, salva a foto e depois passa um tempão procurando as instruções. Com as 301 receitas reunidas em uma coleção, você pode escolher a bolsa e começar a tecer com a receita à mão."}'::jsonb WHERE block_key = 'para_quem';

UPDATE public.content_blocks SET content = content || '{"title":"301 Receitas de *Bolsas de Crochê*","text":"Uma coleção digital para consultar da escolha do modelo ao acabamento da peça. Abra a receita da bolsa que quer fazer e volte a ela sempre que precisar conferir uma medida ou uma etapa da montagem.","benefits":["Escolha do modelo","Medidas da peça","Montagem da bolsa","Acabamento"]}'::jsonb WHERE block_key = 'solucao';

UPDATE public.content_blocks SET content = content || '{"title":"Da inspiração *à bolsa pronta*","before_title":"QUANDO VOCÊ SÓ TEM A FOTO","before":["Salva o modelo","Tenta identificar os pontos","Procura as instruções"],"after_title":"COM A RECEITA EM MÃOS","after":["Escolhe a bolsa","Confere as medidas","Segue as etapas enquanto tece"]}'::jsonb WHERE block_key = 'o_que_muda';

UPDATE public.content_blocks SET content = content || '{"title":"Como usar *sua coleção*","items":[{"question":"Escolha a bolsa","answer":"Pense em quem vai usar a peça e selecione o modelo."},{"question":"Separe os materiais","answer":"Leia a receita inteira e deixe à mão o que vai usar."},{"question":"Comece a tecer","answer":"Siga as instruções e consulte a receita durante a montagem e o acabamento."}]}'::jsonb WHERE block_key = 'sobre_criador';

UPDATE public.content_blocks SET content = content || jsonb_build_object(
  'title', 'Qual vai ser o destino *da sua próxima bolsa?*',
  'cards', jsonb_build_array(
    content->'cards'->0 || '{"title":"Para usar","text":"Escolha um modelo pensando no que você carrega no dia a dia e nas cores que gosta de vestir."}'::jsonb,
    content->'cards'->1 || '{"title":"Para presentear","text":"Faça uma bolsa na cor favorita de quem vai receber o presente."}'::jsonb,
    content->'cards'->2 || '{"title":"Para vender","text":"Escolha modelos que combinem com suas clientes e amplie as opções que você faz por encomenda."}'::jsonb
  )) WHERE block_key = 'quais_projetos';

UPDATE public.content_blocks SET content = jsonb_set(content, '{items}', (
  SELECT jsonb_agg(CASE e->>'question'
    WHEN 'Posso começar sem experiência em crochê?' THEN '{"question":"Preciso conhecer os pontos básicos?","answer":"Conhecer os pontos básicos ajuda a acompanhar as receitas. Se estiver começando, leia as instruções e escolha um modelo com pontos que você já praticou."}'::jsonb
    WHEN 'O que encontro no guia principal?' THEN '{"question":"O que encontro na coleção principal?","answer":"Você recebe 301 receitas de bolsas de crochê em formato digital para escolher modelos e consultar as instruções enquanto faz cada peça."}'::jsonb
    ELSE e END ORDER BY n)
  FROM jsonb_array_elements(content->'items') WITH ORDINALITY AS t(e, n)
)) WHERE block_key = 'faq';

-- Conferência: deve mostrar o título principal igual ao de antes e os 2 itens novos do FAQ = 2
SELECT
  (SELECT content->>'headline' FROM public.content_blocks WHERE block_key = 'hero') AS headline,
  (SELECT content->>'cta_label' FROM public.content_blocks WHERE block_key = 'hero') AS botao_topo,
  (SELECT count(*) FROM public.content_blocks, jsonb_array_elements(content->'items') i
     WHERE block_key = 'faq' AND i->>'question' IN ('Preciso conhecer os pontos básicos?', 'O que encontro na coleção principal?')) AS faq_novas;
