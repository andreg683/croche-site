import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { BLOCK_KEYS, HIDDEN_BY_DEFAULT } from "@/lib/blocks";

export interface LayoutRow {
  block_key: string;
  display_order: number;
  enabled: boolean;
}

/** Seções novas ainda sem posição salva no banco: entram entre as já existentes. */
const UNSAVED_POSITION: Record<string, number> = { modelos: 1.5, por_dentro: 4.5 };

function defaultLayout(): LayoutRow[] {
  return BLOCK_KEYS.map((key, index) => ({
    block_key: key,
    display_order: index + 1,
    enabled: !HIDDEN_BY_DEFAULT.includes(key),
  }));
}

export const getPageLayout = createServerFn({ method: "GET" }).handler(async () => {
  const key = (process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"])!;
  const url = (process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"])!;
  const supabasePublic = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });

  const { data } = await supabasePublic
    .from("content_blocks")
    .select("block_key, display_order, enabled")
    .in("block_key", BLOCK_KEYS);

  const byKey = new Map<string, { display_order: number | null; enabled: boolean | null }>();
  for (const row of data ?? []) {
    byKey.set(row.block_key, { display_order: row.display_order, enabled: row.enabled });
  }

  const layout = defaultLayout().map((fallback) => {
    const row = byKey.get(fallback.block_key);
    return {
      block_key: fallback.block_key,
      display_order:
        typeof row?.display_order === "number" ? row.display_order : (UNSAVED_POSITION[fallback.block_key] ?? fallback.display_order),
      enabled: row ? row.enabled !== false : fallback.enabled,
    };
  });

  layout.sort((a, b) => a.display_order - b.display_order);
  return layout;
});
