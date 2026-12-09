-- Adiciona o 4º card "Para personalizar" na seção "Qual vai ser o destino da sua próxima bolsa?".
-- Só acrescenta se ainda não existir (pode rodar de novo sem duplicar).
UPDATE public.content_blocks
SET content = jsonb_set(content, '{cards}', (content->'cards') || jsonb_build_array(jsonb_build_object(
  'title', 'Para personalizar',
  'text', 'Escolha uma receita e dê seu toque à bolsa com suas cores favoritas e uma alça do seu jeito.',
  'image_url', '/images/croche-personalizar.webp')))
WHERE block_key = 'quais_projetos'
  AND NOT (content->'cards') @> '[{"title": "Para personalizar"}]'::jsonb;

-- Conferência: deve mostrar 4 cards, o último "Para personalizar"
SELECT jsonb_array_length(content->'cards') AS total_cards, content->'cards'->3->>'title' AS quarto_card
FROM public.content_blocks WHERE block_key = 'quais_projetos';
