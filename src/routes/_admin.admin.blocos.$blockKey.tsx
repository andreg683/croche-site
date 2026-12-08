import { useEffect, useState } from "react";
import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { getAllBlocks } from "@/lib/content.functions";
import { saveBlock } from "@/lib/admin-content.functions";
import { getBlockDef, type BlockContent } from "@/lib/blocks";
import { FieldsEditor } from "@/components/admin/FieldsEditor";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_admin/admin/blocos/$blockKey")({
  head: () => ({ meta: [
    { title: "Editar bloco — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Edite o conteúdo da página de crochê." },
    { property: "og:title", content: "Editar bloco — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Edite o conteúdo da página de crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  staleTime: 0,
  shouldReload: true,
  loader: async ({ params }) => {
    const def = getBlockDef(params.blockKey);
    if (!def) throw notFound();
    const blocks = await getAllBlocks();
    return { content: blocks[params.blockKey] ?? {} };
  },
  component: BlockEditor,
  errorComponent: () => (
    <p className="text-sm text-destructive">Não foi possível carregar este bloco.</p>
  ),
  notFoundComponent: () => <p className="text-sm text-muted-foreground">Bloco não encontrado.</p>,
});

function BlockEditor() {
  const { blockKey } = Route.useParams();
  const { content } = Route.useLoaderData();
  const def = getBlockDef(blockKey)!;
  const router = useRouter();
  const save = useServerFn(saveBlock);

  const [value, setValue] = useState<BlockContent>(content);
  const [saving, setSaving] = useState(false);

  const loadedSignature = `${blockKey}::${JSON.stringify(content)}`;
  useEffect(() => {
    setValue(content);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedSignature]);


  async function handleSave() {
    setSaving(true);
    try {
      await save({ data: { blockKey, content: value } });
      toast.success("Alterações salvas!");
      await router.invalidate();
    } catch {
      toast.error("Não foi possível salvar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">{def.label}</h1>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-input px-3 py-2 text-sm font-medium"
        >
          Ver página
        </a>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card p-4">
        <FieldsEditor
          key={blockKey}
          blockKey={blockKey}
          fields={def.fields}
          value={value}
          onChange={setValue}
        />
      </div>

      <div className="sticky bottom-0 mt-6 border-t border-border bg-background/95 py-4">
        <Button onClick={() => void handleSave()} disabled={saving} className="w-full sm:w-auto">
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
      </div>
    </div>
  );
}
