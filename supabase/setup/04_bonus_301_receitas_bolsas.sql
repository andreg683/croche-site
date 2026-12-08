-- Bônus 03: novo nome e nova capa (301 Receitas de Bolsas de Crochê)
UPDATE public.content_blocks
SET content = replace(
      replace(content::text, '"title": "BOLSAS DE CROCHÊ"', '"title": "301 RECEITAS DE BOLSAS DE CROCHÊ"'),
      '/images/croche-bolsas.png', '/images/croche-bolsas.webp'
    )::jsonb
WHERE block_key NOT LIKE 'backup_%'
  AND content::text LIKE '%croche-bolsas.png%';

-- Conferência: deve mostrar "301 RECEITAS DE BOLSAS DE CROCHÊ" e "/images/croche-bolsas.webp"
SELECT item->>'title' AS titulo, item->>'image_url' AS imagem
FROM public.content_blocks, jsonb_array_elements(content->'items') AS item
WHERE block_key = 'bonus' AND item->>'tag' = 'BÔNUS 03';
