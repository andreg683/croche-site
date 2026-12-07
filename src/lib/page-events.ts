import { supabase } from "@/integrations/supabase/client";
import { getStoredUtm } from "./utm";

export type PageEventType = "pageview" | "initiate_checkout";

/** Registra o evento no banco, em paralelo ao Pixel/CAPI. Nunca lança. */
export function logPageEvent(eventType: PageEventType): void {
  if (typeof window === "undefined") return;
  const utm = getStoredUtm();
  void supabase
    .from("page_events")
    .insert({
      event_type: eventType,
      utm_source: utm.utm_source ?? null,
      utm_medium: utm.utm_medium ?? null,
      utm_campaign: utm.utm_campaign ?? null,
      utm_content: utm.utm_content ?? null,
      utm_term: utm.utm_term ?? null,
    })
    .then(() => undefined, () => undefined);
}
