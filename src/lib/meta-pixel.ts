import { sendMetaEvent } from "./meta-capi.functions";
import { utmEventFields } from "./utm";
import { logPageEvent } from "./page-events";
import { META_PIXEL_IDS } from "./meta-pixel-ids";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[] };
    _fbq?: unknown;
    /** PageView já enviado pelo script do <head> (early-pixel.ts). */
    __pageViewId?: string;
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]!) : undefined;
}

export function initMetaPixel(): void {
  if (typeof window === "undefined") return;
  if (window.fbq) return;

  const fbq = function (...args: unknown[]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const f = window.fbq as any;
    if (f.callMethod) f.callMethod(...args);
    else f.queue.push(args);
  } as NonNullable<Window["fbq"]>;
  window.fbq = fbq;
  window._fbq = fbq;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const f = window.fbq as any;
  f.push = f;
  f.loaded = true;
  f.version = "2.0";
  f.queue = [];

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  for (const id of META_PIXEL_IDS) fbq("init", id);
}

async function waitForFbp(timeoutMs = 3000): Promise<string | undefined> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const fbp = getCookie("_fbp");
    if (fbp) return fbp;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  return getCookie("_fbp");
}

async function capi(
  eventName: string,
  eventId: string,
  customData?: Record<string, string | number>,
): Promise<void> {
  const fbp = await waitForFbp();
  void sendMetaEvent({
    data: {
      event_name: eventName,
      event_id: eventId,
      event_time: Math.floor(Date.now() / 1000),
      action_source: "website",
      event_source_url: window.location.href,
      ...(fbp ? { fbp } : {}),
      ...(getCookie("_fbc") ? { fbc: getCookie("_fbc")! } : {}),
      ...(customData ? { custom_data: customData } : {}),
    },
  }).catch(() => undefined);
}

export function trackPageView(): void {
  if (typeof window === "undefined") return;
  initMetaPixel();
  const early = window.__pageViewId;
  delete window.__pageViewId;
  const eventId = early ?? newEventId();
  const utm = utmEventFields();
  if (!early) window.fbq?.("track", "PageView", { ...utm }, { eventID: eventId });
  logPageEvent("pageview");
  void capi("PageView", eventId, Object.keys(utm).length ? utm : undefined);
}

export function trackInitiateCheckout(contentName: string, value?: number): void {
  if (typeof window === "undefined") return;
  initMetaPixel();
  const eventId = newEventId();
  const customData: Record<string, string | number> = {
    content_name: contentName,
    currency: "BRL",
    ...utmEventFields(),
  };
  if (typeof value === "number" && !Number.isNaN(value)) customData["value"] = value;
  window.fbq?.("track", "InitiateCheckout", customData, { eventID: eventId });
  logPageEvent("initiate_checkout");
  void capi("InitiateCheckout", eventId, customData);
}

