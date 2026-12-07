import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { BLOCK_KEYS } from "@/lib/blocks";

export interface LayoutInputItem {
  block_key: string;
  display_order: number;
  enabled: boolean;
}

export const saveLayout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { items: LayoutInputItem[] }) => {
    if (!Array.isArray(input?.items) || input.items.length === 0) {
      throw new Error("Lista inválida");
    }
    for (const item of input.items) {
      if (!BLOCK_KEYS.includes(item.block_key)) throw new Error("Bloco inválido");
      if (!Number.isInteger(item.display_order)) throw new Error("Ordem inválida");
      if (typeof item.enabled !== "boolean") throw new Error("Visibilidade inválida");
    }
    return input;
  })
  .handler(async ({ data, context }) => {
    for (const item of data.items) {
      // Only display_order/enabled are touched; content is never written here.
      const { data: updated, error } = await context.supabase
        .from("content_blocks")
        .update({ display_order: item.display_order, enabled: item.enabled })
        .eq("block_key", item.block_key)
        .select("block_key");
      if (error) throw new Error(error.message);
      if (!updated || updated.length === 0) {
        const { error: insertError } = await context.supabase.from("content_blocks").insert({
          block_key: item.block_key,
          display_order: item.display_order,
          enabled: item.enabled,
        });
        if (insertError) throw new Error(insertError.message);
      }
    }
    return { ok: true };
  });
