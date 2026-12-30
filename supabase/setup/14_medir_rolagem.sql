-- Deixa a página registrar até onde cada visita chega (metade, bônus, oferta e botão).
-- Só amplia a lista de registros aceitos; nenhum dado é apagado.
DROP POLICY IF EXISTS page_events_anon_insert ON public.page_events;
CREATE POLICY page_events_anon_insert ON public.page_events FOR INSERT TO anon, authenticated WITH CHECK (
  event_type IN ('pageview','initiate_checkout','depth_open','depth_half','depth_bonus','depth_offer','depth_button')
  AND coalesce(length(utm_source),0) <= 255 AND coalesce(length(utm_medium),0) <= 255
  AND coalesce(length(utm_campaign),0) <= 255 AND coalesce(length(utm_content),0) <= 255
  AND coalesce(length(utm_term),0) <= 255
);
SELECT 'Medição ligada!' AS resultado;
