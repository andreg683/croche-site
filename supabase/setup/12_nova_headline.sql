-- Troca apenas a headline principal (topo da página).
-- Os trechos entre * aparecem destacados em verde-claro.
UPDATE public.content_blocks
SET content = jsonb_set(content, '{headline}', to_jsonb('Tenha acesso a mais de *301 receitas* diferentes de *bolsas de crochê* para fazer sua primeira bolsa, oferecer novos modelos às suas clientes e trabalhar de casa para faturar *até R$ 5 mil por mês*.'::text))
WHERE block_key = 'hero';

-- Conferência: deve mostrar a nova headline
SELECT content->>'headline' AS headline FROM public.content_blocks WHERE block_key = 'hero';
