import { useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { getAllBlocks } from "@/lib/content.functions";
import { saveBlock } from "@/lib/admin-content.functions";
import { NOTIFICACOES_KEY, type NotificacaoItem } from "@/lib/blocks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_admin/admin/notificacoes")({
  head: () => ({ meta: [
    { title: "Notificações — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Gerencie as notificações da página de crochê." },
    { property: "og:title", content: "Notificações — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Gerencie as notificações da página de crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  loader: async () => {
    const blocks = await getAllBlocks();
    return { content: blocks[NOTIFICACOES_KEY] ?? {} };
  },
  component: NotificacoesEditor,
  errorComponent: () => (
    <p className="text-sm text-destructive">Não foi possível carregar as notificações.</p>
  ),
});

function num(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function NotificacoesEditor() {
  const { content } = Route.useLoaderData();
  const router = useRouter();
  const save = useServerFn(saveBlock);

  const [enabled, setEnabled] = useState(content["enabled"] === true);
  const [vagas, setVagas] = useState(String(num(content["vagas_restantes"], 0)));
  const [items, setItems] = useState<NotificacaoItem[]>(() =>
    (Array.isArray(content["items"]) ? (content["items"] as unknown[]) : []).map((raw) => {
      const item = (raw ?? {}) as Record<string, unknown>;
      return {
        text: typeof item["text"] === "string" ? item["text"] : "",
        spawn_delay_seconds: num(item["spawn_delay_seconds"], 10),
        duration_seconds: num(item["duration_seconds"], 4),
      };
    }),
  );
  const [saving, setSaving] = useState(false);

  function update(index: number, patch: Partial<NotificacaoItem>) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      next.splice(target, 0, removed!);
      return next;
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      await save({
        data: {
          blockKey: NOTIFICACOES_KEY,
          content: {
            enabled,
            vagas_restantes: num(vagas, 0),
            items: items.map((item) => ({
              text: item.text,
              spawn_delay_seconds: num(item.spawn_delay_seconds, 10),
              duration_seconds: num(item.duration_seconds, 4),
            })),
          },
        },
      });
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
        <h1 className="text-2xl font-bold text-foreground">Notificações</h1>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-input px-3 py-2 text-sm font-medium"
        >
          Ver página
        </a>
      </div>

      <div className="mt-6 space-y-6 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="notif-enabled">Ativar notificações na página</Label>
          <Switch id="notif-enabled" checked={enabled} onCheckedChange={setEnabled} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notif-vagas">Vagas restantes</Label>
          <Input
            id="notif-vagas"
            type="number"
            min={0}
            value={vagas}
            onChange={(e) => setVagas(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-foreground">
            Notificações (a ordem define a sequência)
          </p>

          {items.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhuma notificação cadastrada ainda.</p>
          )}

          {items.map((item, index) => (
            <div key={index} className="space-y-3 rounded-lg border border-border p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Notificação {index + 1}
                </span>
                <div className="flex gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                  >
                    ↑
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={index === items.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    ↓
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setItems((prev) => prev.filter((_, i) => i !== index))}
                  >
                    Remover
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`notif-text-${index}`}>Texto da notificação</Label>
                <Input
                  id={`notif-text-${index}`}
                  value={item.text}
                  placeholder="Ex: Maria de Recife acabou de garantir acesso"
                  onChange={(e) => update(index, { text: e.target.value })}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`notif-spawn-${index}`}>Aparece após (segundos)</Label>
                  <Input
                    id={`notif-spawn-${index}`}
                    type="number"
                    min={0}
                    value={String(item.spawn_delay_seconds)}
                    onChange={(e) =>
                      update(index, { spawn_delay_seconds: num(e.target.value, 0) })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`notif-duration-${index}`}>Fica visível por (segundos)</Label>
                  <Input
                    id={`notif-duration-${index}`}
                    type="number"
                    min={1}
                    value={String(item.duration_seconds)}
                    onChange={(e) => update(index, { duration_seconds: num(e.target.value, 1) })}
                  />
                </div>
              </div>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setItems((prev) => [
                ...prev,
                { text: "", spawn_delay_seconds: 10, duration_seconds: 4 },
              ])
            }
          >
            Adicionar notificação
          </Button>
        </div>
      </div>

      <div className="sticky bottom-0 mt-6 border-t border-border bg-background/95 py-4">
        <Button onClick={() => void handleSave()} disabled={saving} className="w-full sm:w-auto">
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
      </div>
    </div>
  );
}
