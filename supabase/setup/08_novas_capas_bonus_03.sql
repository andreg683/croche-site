-- Novas capas dos 4 bônus + Bônus 03 vira "Guia de Fotos de Divulgação".
-- Mexe só no bloco "bonus". O produto principal (301 Receitas de Bolsas de Crochê) não muda.
UPDATE public.content_blocks
SET content = jsonb_set(content, '{items}', (
  SELECT jsonb_agg(
    CASE e->>'tag'
      WHEN 'BÔNUS 01' THEN e || '{"image_url": "/images/bonus-01.webp"}'::jsonb
      WHEN 'BÔNUS 02' THEN e || '{"image_url": "/images/bonus-02.webp"}'::jsonb
      WHEN 'BÔNUS 03' THEN e || jsonb_build_object(
        'image_url', '/images/bonus-03.webp',
        'title', 'GUIA DE FOTOS DE DIVULGAÇÃO',
        'text', 'Aprenda a fotografar suas bolsas de crochê, da escolha da luz e do fundo ao melhor ângulo para mostrar os detalhes de cada peça. Você também recebe 100 fotos prontas para usar nas suas divulgações.',
        'plan_text', 'Aprenda a fotografar suas bolsas + 100 fotos prontas para divulgar.')
      WHEN 'BÔNUS 04' THEN e || '{"image_url": "/images/bonus-04.webp"}'::jsonb
      ELSE e
    END ORDER BY n)
  FROM jsonb_array_elements(content->'items') WITH ORDINALITY AS t(e, n)
))
WHERE block_key = 'bonus';

-- Conferência: deve mostrar "GUIA DE FOTOS DE DIVULGAÇÃO" e 4
SELECT
  (SELECT i->>'title' FROM public.content_blocks, jsonb_array_elements(content->'items') i
     WHERE block_key = 'bonus' AND i->>'tag' = 'BÔNUS 03') AS titulo_bonus_03,
  (SELECT count(*) FROM public.content_blocks, jsonb_array_elements(content->'items') i
     WHERE block_key = 'bonus' AND i->>'image_url' LIKE '/images/bonus-0%') AS capas_novas;
