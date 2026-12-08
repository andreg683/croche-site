import { useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { getAllBlocks } from "@/lib/content.functions";
import { saveBlock } from "@/lib/admin-content.functions";
import { CUSTOM_SCRIPTS_KEY } from "@/lib/blocks";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/_admin/admin/scripts")({
  head: () => ({ meta: [
    { title: "Scripts — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Gerencie as integrações da página de crochê." },
    { property: "og:title", content: "Scripts — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Gerencie as integrações da página de crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: async () => {
    const blocks = await getAllBlocks();
    const content = blocks[CUSTOM_SCRIPTS_KEY] ?? {};
    const value = content["head_scripts"];
    return { headScripts: typeof value === "string" ? value : "" };
  },
  component: ScriptsPage,
  errorComponent: () => (
    <p className="text-sm text-destructive">Não foi possível carregar os scripts.</p>
  ),
});

function ScriptsPage() {
  const { headScripts } = Route.useLoaderData();
  const router = useRouter();
  const save = useServerFn(saveBlock);
  const [value, setValue] = useState(headScripts);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      await save({ data: { blockKey: CUSTOM_SCRIPTS_KEY, content: { head_scripts: value } } });
      toast.success("Scripts salvos com sucesso");
      await router.invalidate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Scripts</h1>
      </div>
      <p className="rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
        Este conteúdo será inserido diretamente no {"<head>"} de todas as páginas do site. Cole aqui
        apenas scripts de fontes confiáveis.
      </p>
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        rows={18}
        spellCheck={false}
        className="font-mono text-xs"
        placeholder="<script>...</script>"
      />
      <Button onClick={() => void handleSave()} disabled={saving}>
        {saving ? "Salvando..." : "Salvar alterações"}
      </Button>
    </div>
  );
}
