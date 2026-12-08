-- Troca "e-book" por "método" em todos os textos da página
UPDATE public.content_blocks
SET content = replace(replace(replace(content::text, 'E-BOOK', 'MÉTODO'), 'E-book', 'Método'), 'e-book', 'método')::jsonb
WHERE block_key NOT LIKE 'backup_%'
  AND content::text ILIKE '%e-book%';

-- Conferência: deve mostrar 0 (zero)
SELECT count(*) AS ainda_com_ebook FROM public.content_blocks
WHERE block_key NOT LIKE 'backup_%' AND content::text ILIKE '%e-book%';
