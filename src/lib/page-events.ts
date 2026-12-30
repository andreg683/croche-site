import type { FunnelEvent } from "./funnel";
import { getStoredUtm } from "./utm";

export type PageEventType = "pageview" | "initiate_checkout" | FunnelEvent;

/**
 * Registra o evento no banco, em paralelo ao Pixel/CAPI. Nunca lança.
 * Usa a API REST direto para a página de vendas não baixar o cliente do Supabase.
 */
export function logPageEvent(eventType: PageEventType): void {
  if (typeof window === "undefined") return;
  const utm = getStoredUtm();
  const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string;
  void fetch(`${import.meta.env["VITE_SUPABASE_URL"]}/rest/v1/page_events`, {
    method: "POST",
    keepalive: true,
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({
      event_type: eventType,
      utm_source: utm.utm_source ?? null,
      utm_medium: utm.utm_medium ?? null,
      utm_campaign: utm.utm_campaign ?? null,
      utm_content: utm.utm_content ?? null,
      utm_term: utm.utm_term ?? null,
    }),
  }).catch(() => undefined);
}
