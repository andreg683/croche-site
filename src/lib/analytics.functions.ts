import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { brasiliaDay, brasiliaDayStart, FUNNEL_STEPS } from "@/lib/funnel";

export type AnalyticsPeriod = "today" | "7d" | "30d" | "all";

export interface AnalyticsDay {
  date: string;
  pageviews: number;
  checkouts: number;
}

export interface AnalyticsSummary {
  pageviews: number;
  checkouts: number;
  /** Quantas visitas chegaram a cada ponto, na ordem de FUNNEL_STEPS. */
  funnel: number[];
  days: AnalyticsDay[];
}

const DAY_MS = 86_400_000;
const TABLE_DAYS = 14;

function periodStart(period: AnalyticsPeriod): Date | null {
  const now = Date.now();
  if (period === "today") return brasiliaDayStart(brasiliaDay(new Date(now)));
  if (period === "7d") return new Date(now - 7 * DAY_MS);
  if (period === "30d") return new Date(now - 30 * DAY_MS);
  return null;
}

export const getAnalytics = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { period: AnalyticsPeriod }) => input)
  .handler(async ({ data, context }): Promise<AnalyticsSummary> => {
    // Contagem feita pelo banco: ele devolve no máximo 1.000 linhas por consulta.
    const count = async (event: string, from: Date | null, to?: Date) => {
      let query = context.supabase
        .from("page_events")
        .select("id", { count: "exact", head: true })
        .eq("event_type", event);
      if (from) query = query.gte("created_at", from.toISOString());
      if (to) query = query.lt("created_at", to.toISOString());
      const { count: total, error } = await query;
      if (error) throw new Error(error.message);
      return total ?? 0;
    };

    const start = periodStart(data.period);
    const today = brasiliaDayStart(brasiliaDay(new Date())).getTime();
    const [pageviews, checkouts, funnel, days] = await Promise.all([
      count("pageview", start),
      count("initiate_checkout", start),
      Promise.all(FUNNEL_STEPS.map((step) => count(step.event, start))),
      Promise.all(
        Array.from({ length: TABLE_DAYS }, async (_, i) => {
          const from = new Date(today - i * DAY_MS);
          const to = new Date(from.getTime() + DAY_MS);
          const [views, clicks] = await Promise.all([
            count("pageview", from, to),
            count("initiate_checkout", from, to),
          ]);
          return { date: brasiliaDay(from), pageviews: views, checkouts: clicks };
        }),
      ),
    ]);

    return { pageviews, checkouts, funnel, days };
  });

export const resetAnalytics = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("page_events")
      .delete()
      .gte("created_at", "1970-01-01T00:00:00Z");
    if (error) throw new Error(error.message);
    return { ok: true };
  });
