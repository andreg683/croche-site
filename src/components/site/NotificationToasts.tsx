import { useEffect, useState } from "react";
import type { BlockContent, NotificacaoItem } from "@/lib/blocks";

function toNumber(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

export function NotificationToasts({ content }: { content?: BlockContent | undefined }) {
  const enabled = content?.["enabled"] === true;
  const vagas = toNumber(content?.["vagas_restantes"], 0);
  const rawItems = Array.isArray(content?.["items"]) ? (content["items"] as unknown[]) : [];

  const items: NotificacaoItem[] = rawItems
    .map((raw) => {
      const item = (raw ?? {}) as Record<string, unknown>;
      return {
        text: typeof item["text"] === "string" ? item["text"] : "",
        spawn_delay_seconds: toNumber(item["spawn_delay_seconds"], 10),
        duration_seconds: toNumber(item["duration_seconds"], 4),
      };
    })
    .filter((item) => item.text.trim().length > 0);

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  const active = items[index];
  const count = items.length;

  useEffect(() => {
    if (!enabled || count === 0 || !active) return;
    let timer: ReturnType<typeof setTimeout>;

    if (!visible) {
      timer = setTimeout(() => setVisible(true), active.spawn_delay_seconds * 1000);
    } else {
      timer = setTimeout(() => {
        setVisible(false);
        setIndex((prev) => (prev + 1) % count);
      }, active.duration_seconds * 1000);
    }

    return () => clearTimeout(timer);
  }, [enabled, count, active, visible, index]);

  if (!enabled || count === 0 || !active) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed left-1/2 top-4 z-[100] w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 md:left-4 md:translate-x-0"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border border-border bg-card p-3 shadow-lg transition-all duration-500 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
      >
        <span className="text-2xl leading-none" aria-hidden="true">
          🐣
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug text-foreground">{active.text}</p>
          <p className="mt-1 text-xs text-muted-foreground">Restam {vagas} vagas</p>
        </div>
      </div>
    </div>
  );
}
