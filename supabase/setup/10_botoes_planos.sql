-- Troca só o texto dos botões dos dois planos. Links, pop-up e preços ficam iguais.
UPDATE public.content_blocks
SET content = jsonb_set(content, '{plans}', (
  SELECT jsonb_agg(e || '{"button_text": "QUERO MINHAS 301 RECEITAS"}'::jsonb ORDER BY n)
  FROM jsonb_array_elements(content->'plans') WITH ORDINALITY AS t(e, n)
))
WHERE block_key = 'planos';

-- Conferência: deve mostrar os 2 planos com "QUERO MINHAS 301 RECEITAS"
SELECT p->>'name' AS plano, p->>'button_text' AS botao, p->>'button_url' AS link
FROM public.content_blocks, jsonb_array_elements(content->'plans') p
WHERE block_key = 'planos';
