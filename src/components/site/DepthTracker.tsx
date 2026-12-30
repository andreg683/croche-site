import { useEffect } from "react";
import type { FunnelEvent } from "@/lib/funnel";
import { logPageEvent } from "@/lib/page-events";

/** Tempo na tela para contar como "viu": quem passa direto pelo trecho não entra. */
const DWELL_MS = 1000;

/** Registra até onde cada visita chegou. Cada ponto conta uma vez por visita. */
export function DepthTracker() {
  useEffect(() => {
    const sent = new Set<FunnelEvent>();
    const send = (event: FunnelEvent) => {
      if (sent.has(event)) return;
      sent.add(event);
      logPageEvent(event);
    };
    send("depth_open");

    const onScroll = () => {
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight / 2) return;
      window.removeEventListener("scroll", onScroll);
      send("depth_half");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = new Map<Element, FunnelEvent>();
    const add = (selector: string, event: FunnelEvent) => {
      const el = document.querySelector(selector);
      if (el) targets.set(el, event);
    };
    add("#bonus", "depth_bonus");
    add("#oferta", "depth_offer");
    add("#oferta button", "depth_button");

    const timers = new Map<Element, ReturnType<typeof setTimeout>>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          clearTimeout(timers.get(target));
          if (!isIntersecting) continue;
          timers.set(
            target,
            setTimeout(() => {
              io.unobserve(target);
              send(targets.get(target)!);
            }, DWELL_MS),
          );
        }
      },
      // Só conta quando o trecho ocupa a parte central da tela.
      { rootMargin: "-15% 0px -15% 0px" },
    );
    targets.forEach((_, el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, []);
  return null;
}
