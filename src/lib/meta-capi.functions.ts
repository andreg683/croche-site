import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/** Cada pixel tem o próprio token, guardado só nas variáveis de ambiente da hospedagem. */
const PIXELS = [
  { id: "1205648081987613", tokenEnv: "META_CAPI_TOKEN" },
  { id: "2394379248060708", tokenEnv: "META_CAPI_TOKEN_2" },
] as const;

async function sendToPixel(pixelId: string, token: string, payload: unknown): Promise<boolean> {
  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    if (res.ok) return true;
    console.error("[meta-capi] request failed", pixelId, res.status, await res.text());
  } catch (error) {
    console.error("[meta-capi] error", pixelId, error);
  }
  return false;
}

type CapiInput = {
  event_name: string;
  event_id: string;
  event_time: number;
  event_source_url: string;
  action_source?: string;
  fbp?: string;
  fbc?: string;
  custom_data?: Record<string, string | number> | undefined;
};

export const sendMetaEvent = createServerFn({ method: "POST" })
  .validator((input: CapiInput) => {
    if (!input || typeof input.event_name !== "string" || typeof input.event_id !== "string") {
      throw new Error("Invalid input");
    }
    return input;
  })
  .handler(async ({ data }) => {
    const targets = PIXELS.map((p) => ({ id: p.id, token: process.env[p.tokenEnv]?.trim() }));
    if (!targets.some((p) => p.token)) return { ok: false, error: "missing_token" };

    const headers = getRequest()?.headers;
    const ip =
      headers?.get("cf-connecting-ip") ||
      headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      undefined;
    const userAgent = headers?.get("user-agent") || undefined;

    const userData: Record<string, string> = {};
    if (ip) userData["client_ip_address"] = ip;
    if (userAgent) userData["client_user_agent"] = userAgent;
    if (data.fbp) userData["fbp"] = data.fbp;
    if (data.fbc) userData["fbc"] = data.fbc;

    const payload = {
      data: [
        {
          event_name: data.event_name,
          event_id: data.event_id,
          event_time: data.event_time || Math.floor(Date.now() / 1000),
          action_source: data.action_source || "website",
          event_source_url: data.event_source_url,
          user_data: userData,
          ...(data.custom_data ? { custom_data: data.custom_data } : {}),
        },
      ],
    };

    const results = await Promise.all(
      targets.map(async (p) => ({
        pixel: p.id,
        status: !p.token
          ? "missing_token"
          : (await sendToPixel(p.id, p.token, payload))
            ? "sent"
            : "request_failed",
      })),
    );
    return { ok: results.every((p) => p.status === "sent"), pixels: results };
  });
