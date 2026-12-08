-- Tira a palavra "método" da página:
-- junto do nome do produto ela some; nas outras frases vira "material".
UPDATE public.content_blocks
SET content = replace(replace(replace(replace(replace(content::text,
      'Método 301', '301'),
      'método 301', '301'),
      'MÉTODO + ', '301 RECEITAS DE BOLSAS DE CROCHÊ + '),
      'Método ', 'Material '),
      'método', 'material')::jsonb
WHERE block_key NOT LIKE 'backup_%'
  AND (content::text LIKE '%método%' OR content::text LIKE '%Método%' OR content::text LIKE '%MÉTODO%');

-- Conferência: deve mostrar 0
SELECT count(*) AS ainda_com_metodo
FROM public.content_blocks
WHERE block_key NOT LIKE 'backup_%'
  AND (content::text LIKE '%método%' OR content::text LIKE '%Método%' OR content::text LIKE '%MÉTODO%');
