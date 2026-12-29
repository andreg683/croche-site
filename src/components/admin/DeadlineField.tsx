import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { extendDeadline, formatCountdown, parseDeadline, startFromNow } from "@/lib/deadline";

const EXTENSIONS: [number, string][] = [
  [1, "+ 1 hora"],
  [6, "+ 6 horas"],
  [12, "+ 12 horas"],
  [24, "+ 1 dia"],
];

/** Controle do prazo da oferta. As mudanças só valem depois de "Salvar alterações". */
export function DeadlineField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  const [time, setTime] = useState({ h: "15", m: "49", s: "30" });
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const end = parseDeadline(value);
  const running = end !== null && end > now;
  const numbers = [time.h, time.m, time.s].map((v) => Math.max(0, Math.floor(Number(v) || 0))) as [number, number, number];

  return (
    <div className="space-y-4 rounded-lg border border-border p-4">
      <div>
        <Label className="text-base font-semibold">{label}</Label>
        <p className="mt-2 text-3xl font-bold tabular-nums text-foreground">
          {running ? formatCountdown((end - now) / 1000) : "Oferta encerrada"}
        </p>
        <p className="text-sm text-muted-foreground">
          {running
            ? `Acaba em ${new Date(end).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}, no horário deste computador.`
            : "O relógio não aparece na página."}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">Estender a oferta</p>
        <div className="flex flex-wrap gap-2">
          {EXTENSIONS.map(([hours, text]) => (
            <Button key={hours} type="button" variant="secondary" size="sm" onClick={() => onChange(extendDeadline(value, hours, Date.now()))}>
              {text}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">Recomeçar a contagem</p>
        <div className="flex flex-wrap items-end gap-2">
          {(
            [
              ["h", "Horas"],
              ["m", "Minutos"],
              ["s", "Segundos"],
            ] as const
          ).map(([key, text]) => (
            <label key={key} className="w-20 text-xs text-muted-foreground">
              {text}
              <Input type="number" min={0} value={time[key]} onChange={(e) => setTime((t) => ({ ...t, [key]: e.target.value }))} />
            </label>
          ))}
          <Button type="button" size="sm" disabled={numbers.every((n) => n === 0)} onClick={() => onChange(startFromNow(...numbers, Date.now()))}>
            ↻ Recomeçar agora
          </Button>
          {running ? (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange(new Date().toISOString())}>
              Encerrar oferta
            </Button>
          ) : null}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Depois de mexer, clique em <strong>Salvar alterações</strong>. O prazo é o mesmo para todos os visitantes: quando a
        oferta acabar de vez, suba o preço aqui e no checkout.
      </p>
    </div>
  );
}
