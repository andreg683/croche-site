import { useEffect, useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { GripVertical } from "lucide-react";
import { getPageLayout, type LayoutRow } from "@/lib/layout.functions";
import { saveLayout } from "@/lib/admin-layout.functions";
import { BLOCKS } from "@/lib/blocks";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_admin/admin/ordem")({
  head: () => ({ meta: [
    { title: "Ordem e visibilidade — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Organize as seções da página de crochê." },
    { property: "og:title", content: "Ordem e visibilidade — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Organize as seções da página de crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: async () => ({ layout: await getPageLayout() }),
  component: OrdemPage,
  errorComponent: () => (
    <p className="text-sm text-destructive">Não foi possível carregar a ordem dos blocos.</p>
  ),
});

const LABELS: Record<string, string> = Object.fromEntries(
  BLOCKS.map((block) => [block.key, block.label]),
);

function OrdemPage() {
  const { layout } = Route.useLoaderData();
  const router = useRouter();
  const save = useServerFn(saveLayout);

  const [items, setItems] = useState<LayoutRow[]>(layout);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setItems(layout);
  }, [layout]);

  function move(from: number, to: number) {
    if (from === to) return;
    setItems((current) => {
      const next = [...current];
      const [moved] = next.splice(from, 1);
      if (!moved) return current;
      next.splice(to, 0, moved);
      return next.map((item, index) => ({ ...item, display_order: index + 1 }));
    });
  }

  function toggle(key: string, value: boolean) {
    setItems((current) =>
      current.map((item) => (item.block_key === key ? { ...item, enabled: value } : item)),
    );
  }

  async function handleSave() {
    setSaving(true);
    try {
      await save({
        data: {
          items: items.map((item, index) => ({
            block_key: item.block_key,
            display_order: index + 1,
            enabled: item.enabled,
          })),
        },
      });
      toast.success("Ordem e visibilidade salvas");
      await router.invalidate();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold text-foreground">Ordem e Visibilidade</h1>
      <p className="text-sm text-muted-foreground">
        Arraste os blocos para mudar a ordem na página e use o botão para ligar ou desligar cada
        bloco.
      </p>

      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={item.block_key}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(event) => {
              event.preventDefault();
              if (dragIndex !== null && dragIndex !== index) {
                move(dragIndex, index);
                setDragIndex(index);
              }
            }}
            onDragEnd={() => setDragIndex(null)}
            className={`flex items-center gap-3 rounded-md border border-border bg-card p-3 ${
              dragIndex === index ? "opacity-60" : ""
            }`}
          >
            <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground" />
            <span className="w-6 text-sm text-muted-foreground">{index + 1}</span>
            <span className="flex-1 text-sm font-medium text-foreground">
              {LABELS[item.block_key] ?? item.block_key}
            </span>
            <Switch
              checked={item.enabled}
              onCheckedChange={(value) => toggle(item.block_key, value)}
              aria-label={`Mostrar bloco ${LABELS[item.block_key] ?? item.block_key}`}
            />
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Button onClick={() => void handleSave()} disabled={saving}>
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
        <Button variant="outline" onClick={() => setItems(layout)} disabled={saving}>
          Desfazer
        </Button>
      </div>
    </div>
  );
}
