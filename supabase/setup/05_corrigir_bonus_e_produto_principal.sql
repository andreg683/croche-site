-- 1) Bônus 03 volta ao nome original "BOLSAS DE CROCHÊ"
-- 2) Produto principal passa a usar a nova capa (croche-main.webp)
UPDATE public.content_blocks
SET content = replace(
      replace(content::text, '"title": "301 RECEITAS DE BOLSAS DE CROCHÊ"', '"title": "BOLSAS DE CROCHÊ"'),
      '/images/croche-main.png', '/images/croche-main.webp'
    )::jsonb
WHERE block_key NOT LIKE 'backup_%'
  AND (content::text LIKE '%301 RECEITAS DE BOLSAS%' OR content::text LIKE '%croche-main.png%');

-- Conferência: deve mostrar 0 e 0
SELECT
  (SELECT count(*) FROM public.content_blocks WHERE block_key NOT LIKE 'backup_%' AND content::text LIKE '%301 RECEITAS%') AS ainda_301_no_bonus,
  (SELECT count(*) FROM public.content_blocks WHERE block_key NOT LIKE 'backup_%' AND content::text LIKE '%croche-main.png%') AS ainda_capa_antiga;
