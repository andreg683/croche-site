/** Pontos da página medidos em cada visita, na ordem em que aparecem no painel. */
export const FUNNEL_STEPS = [
  { event: "depth_open", label: "Abriram a página" },
  { event: "depth_half", label: "Chegaram na metade" },
  { event: "depth_bonus", label: "Viram os bônus" },
  { event: "depth_offer", label: "Viram a oferta" },
  { event: "depth_button", label: "Viram o botão de compra" },
] as const;

export type FunnelEvent = (typeof FUNNEL_STEPS)[number]["event"];

/** O dia do painel segue o horário de Brasília (UTC-3), não o do servidor. */
const BRASILIA_MS = 3 * 3_600_000;

export function brasiliaDay(date: Date): string {
  return new Date(date.getTime() - BRASILIA_MS).toISOString().slice(0, 10);
}

export function brasiliaDayStart(day: string): Date {
  return new Date(`${day}T00:00:00-03:00`);
}
