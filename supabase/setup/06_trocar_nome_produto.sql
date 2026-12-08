-- Troca o nome "Crochê do Zero ao Encanto" por "301 Receitas de Bolsas de Crochê"
UPDATE public.content_blocks
SET content = replace(
      replace(content::text, 'Crochê do Zero ao Encanto', '301 Receitas de Bolsas de Crochê'),
      'CROCHÊ DO ZERO AO ENCANTO', '301 RECEITAS DE BOLSAS DE CROCHÊ'
    )::jsonb
WHERE block_key NOT LIKE 'backup_%'
  AND content::text ILIKE '%zero ao encanto%';

-- Conferência: deve mostrar 0
SELECT count(*) AS ainda_com_nome_antigo
FROM public.content_blocks
WHERE block_key NOT LIKE 'backup_%' AND content::text ILIKE '%zero ao encanto%';
