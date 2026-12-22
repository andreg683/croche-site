import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { DEFAULT_CONTENT, type BlockContent } from "@/lib/blocks";
import { applyPriceUpdates } from "@/lib/price-updates";

export const getAllBlocks = createServerFn({ method: "GET" }).handler(async () => {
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

  const { data } = await supabasePublic.from("content_blocks").select("block_key, content");

  const blocks: Record<string, BlockContent> = {};
  for (const [k, v] of Object.entries(DEFAULT_CONTENT)) {
    blocks[k] = { ...v };
  }
  for (const row of data ?? []) {
    const content = (row.content ?? {}) as BlockContent;
    if (Object.keys(content).length > 0) {
      blocks[row.block_key] = { ...(blocks[row.block_key] ?? {}), ...content };
    }
  }
  if (blocks["planos"]) blocks["planos"] = applyPriceUpdates(blocks["planos"]);
  return blocks;
});
