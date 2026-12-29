/** Prazo salvo como data ISO. Aceita vazio ou inválido e devolve null. */
export function parseDeadline(value: string): number | null {
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/** Novo prazo contado a partir de agora. */
export function startFromNow(hours: number, minutes: number, seconds: number, now: number): string {
  const total = Math.max(0, hours * 3600 + minutes * 60 + seconds);
  return new Date(now + total * 1000).toISOString();
}

/** Soma horas ao prazo atual; se ele já acabou, soma a partir de agora. */
export function extendDeadline(value: string, hours: number, now: number): string {
  const base = Math.max(parseDeadline(value) ?? now, now);
  return new Date(base + hours * 3_600_000).toISOString();
}

/** 57330 → "15 : 55 : 30" */
export function formatCountdown(secondsLeft: number): string {
  const s = Math.max(0, Math.floor(secondsLeft));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(" : ");
}
