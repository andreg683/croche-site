import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getAnalytics, resetAnalytics, type AnalyticsPeriod } from "@/lib/analytics.functions";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_admin/admin/analytics")({
  head: () => ({ meta: [
    { title: "Analytics — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Acompanhe visitas e checkouts da página de crochê." },
    { property: "og:title", content: "Analytics — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Acompanhe visitas e checkouts da página de crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: AnalyticsPage,
  errorComponent: () => (
    <p className="text-sm text-destructive">Não foi possível carregar os dados.</p>
  ),
});

const PERIODS: { value: AnalyticsPeriod; label: string }[] = [
  { value: "today", label: "Hoje" },
  { value: "7d", label: "Últimos 7 dias" },
  { value: "30d", label: "Últimos 30 dias" },
  { value: "all", label: "Todo período" },
];

function rate(checkouts: number, pageviews: number): string {
  if (!pageviews) return "0%";
  return `${((checkouts / pageviews) * 100).toFixed(1)}%`;
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function AnalyticsPage() {
  const [period, setPeriod] = useState<AnalyticsPeriod>("7d");
  const fetchAnalytics = useServerFn(getAnalytics);
  const { data, isLoading } = useQuery({
    queryKey: ["analytics", period],
    queryFn: () => fetchAnalytics({ data: { period } }),
  });
  const doReset = useServerFn(resetAnalytics);
  const queryClient = useQueryClient();
  const [resetting, setResetting] = useState(false);

  async function handleReset() {
    if (
      !window.confirm(
        "Tem certeza que deseja resetar todos os dados do Analytics? Essa ação não pode ser desfeita.",
      )
    )
      return;
    setResetting(true);
    try {
      await doReset();
      await queryClient.invalidateQueries({ queryKey: ["analytics"] });
      toast.success("Analytics resetado.");
    } catch {
      toast.error("Não foi possível resetar o Analytics.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Entradas na página e checkouts iniciados.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <Button
            key={p.value}
            size="sm"
            variant={period === p.value ? "default" : "outline"}
            onClick={() => setPeriod(p.value)}
          >
            {p.label}
          </Button>
        ))}
        <Button
          size="sm"
          variant="destructive"
          className="ml-auto"
          disabled={resetting}
          onClick={handleReset}
        >
          {resetting ? "Resetando..." : "Resetar Analytics"}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Pageviews", value: data ? String(data.pageviews) : "—" },
          { label: "Checkouts iniciados", value: data ? String(data.checkouts) : "—" },
          {
            label: "Taxa de conversão",
            value: data ? rate(data.checkouts, data.pageviews) : "—",
          },
        ].map((card) => (
          <div key={card.label} className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-3xl font-bold text-foreground">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-2 font-semibold">Data</th>
              <th className="px-4 py-2 font-semibold">Pageviews</th>
              <th className="px-4 py-2 font-semibold">Checkouts iniciados</th>
              <th className="px-4 py-2 font-semibold">Conversão do dia</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td className="px-4 py-3 text-muted-foreground" colSpan={4}>
                  Carregando...
                </td>
              </tr>
            )}
            {data?.days.map((day) => (
              <tr key={day.date} className="border-b border-border last:border-0">
                <td className="px-4 py-2">{formatDate(day.date)}</td>
                <td className="px-4 py-2">{day.pageviews}</td>
                <td className="px-4 py-2">{day.checkouts}</td>
                <td className="px-4 py-2">{rate(day.checkouts, day.pageviews)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
