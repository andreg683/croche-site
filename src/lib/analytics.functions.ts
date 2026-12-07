import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type AnalyticsPeriod = "today" | "7d" | "30d" | "all";

export interface AnalyticsDay {
  date: string;
  pageviews: number;
  checkouts: number;
}

export interface AnalyticsSummary {
  pageviews: number;
  checkouts: number;
  days: AnalyticsDay[];
}

function periodStart(period: AnalyticsPeriod): Date | null {
  const now = new Date();
  if (period === "today") {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  if (period === "7d") return new Date(now.getTime() - 7 * 86400000);
  if (period === "30d") return new Date(now.getTime() - 30 * 86400000);
  return null;
}

function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export const getAnalytics = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { period: AnalyticsPeriod }) => input)
  .handler(async ({ data, context }): Promise<AnalyticsSummary> => {
    const start = periodStart(data.period);
    const last14 = new Date(Date.now() - 13 * 86400000);
    const last14Start = new Date(
      last14.getFullYear(),
      last14.getMonth(),
      last14.getDate(),
    );
    const from = start && start < last14Start ? start : last14Start;

    const query = context.supabase
      .from("page_events")
      .select("event_type, created_at")
      .gte("created_at", from.toISOString())
      .order("created_at", { ascending: false })
      .limit(50000);

    const { data: rows, error } = await query;
    if (error) throw new Error(error.message);

    let pageviews = 0;
    let checkouts = 0;
    const byDay = new Map<string, AnalyticsDay>();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const key = dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
      byDay.set(key, { date: key, pageviews: 0, checkouts: 0 });
    }

    for (const row of rows ?? []) {
      const created = new Date(row.created_at);
      const inPeriod = !start || created >= start;
      if (inPeriod) {
        if (row.event_type === "pageview") pageviews++;
        else checkouts++;
      }
      const key = dayKey(
        new Date(created.getFullYear(), created.getMonth(), created.getDate()),
      );
      const day = byDay.get(key);
      if (day) {
        if (row.event_type === "pageview") day.pageviews++;
        else day.checkouts++;
      }
    }

    // Para "Todo período", conta total sem limite de janela.
    if (data.period === "all") {
      const [pv, ck] = await Promise.all([
        context.supabase
          .from("page_events")
          .select("id", { count: "exact", head: true })
          .eq("event_type", "pageview"),
        context.supabase
          .from("page_events")
          .select("id", { count: "exact", head: true })
          .eq("event_type", "initiate_checkout"),
      ]);
      pageviews = pv.count ?? pageviews;
      checkouts = ck.count ?? checkouts;
    }

    return {
      pageviews,
      checkouts,
      days: [...byDay.values()].reverse(),
    };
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
