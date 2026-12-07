import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

const PIXEL_ID = "1596632978909824";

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
    const token = process.env["META_CAPI_TOKEN"];
    if (!token) return { ok: false, error: "missing_token" };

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

    try {
      const res = await fetch(
        `https://graph.facebook.com/v21.0/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      if (!res.ok) {
        console.error("[meta-capi] request failed", res.status, await res.text());
        return { ok: false, error: "request_failed" };
      }
      return { ok: true };
    } catch (error) {
      console.error("[meta-capi] error", error);
      return { ok: false, error: "request_failed" };
    }
  });
