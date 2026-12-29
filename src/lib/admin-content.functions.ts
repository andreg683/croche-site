import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { EDITABLE_KEYS, HIDDEN_BY_DEFAULT, type BlockContent } from "@/lib/blocks";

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
    const { data: updated, error } = await context.supabase
      .from("content_blocks")
      .update({ content: data.content })
      .eq("block_key", data.blockKey)
      .select("block_key");
    if (error) throw new Error(error.message);
    if (!updated || updated.length === 0) {
      // Primeira vez: salvar o conteúdo de uma seção oculta não pode torná-la visível.
      const { error: insertError } = await context.supabase.from("content_blocks").insert({
        block_key: data.blockKey,
        content: data.content,
        enabled: !HIDDEN_BY_DEFAULT.includes(data.blockKey),
      });
      if (insertError) throw new Error(insertError.message);
    }
    return { ok: true };
  });
