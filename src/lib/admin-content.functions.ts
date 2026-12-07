import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { EDITABLE_KEYS, type BlockContent } from "@/lib/blocks";

export const saveBlock = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { blockKey: string; content: BlockContent }) => {
    if (!EDITABLE_KEYS.includes(input.blockKey)) throw new Error("Bloco inválido");
    if (typeof input.content !== "object" || input.content === null) {
      throw new Error("Conteúdo inválido");
    }
    return input;
  })
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("content_blocks")
      .upsert({ block_key: data.blockKey, content: data.content }, { onConflict: "block_key" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });
