import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { toast } from "sonner";
import { getAllBlocks } from "@/lib/content.functions";
import { getPageLayout } from "@/lib/layout.functions";
import { saveBlock } from "@/lib/admin-content.functions";
import { THEME_KEY, type BlockContent, type Json } from "@/lib/blocks";
import {
  COLOR_KEYS,
  DEFAULT_COLORS,
  FONTS,
  FONT_GROUPS,
  PALETTES,
  STYLE_GROUPS,
  allFontsUrl,
  type ColorKey,
  type TextStyle,
  type ThemeConfig,
} from "@/lib/theme";
import { PageFrame, SECTION_COMPONENTS } from "@/components/site/sections";
import { EditProvider, type PathKey } from "@/components/site/editable";
import { ThemeStyle } from "@/components/site/ThemeStyle";
import { FormatToolbar } from "@/components/admin/FormatToolbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_admin/admin/editor")({
  head: () => ({ meta: [
    { title: "Editor visual — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Personalize a página de 301 Receitas de Bolsas de Crochê." },
    { property: "og:title", content: "Editor visual — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Personalize a página de 301 Receitas de Bolsas de Crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: EditorPage,
});

const SECTIONS = SECTION_COMPONENTS;

type Tab = "cores" | "fontes" | "textos" | "estilos" | "preview";
const TABS: { key: Tab; label: string }[] = [
  { key: "cores", label: "🎨 Cores" },
  { key: "fontes", label: "🔤 Fontes" },
  { key: "textos", label: "✏️ Textos" },
  { key: "estilos", label: "🖌️ Estilos" },
  { key: "preview", label: "👁️ Pré-visualização" },
];

interface EditorState {
  theme: ThemeConfig;
  blocks: Record<string, Json>;
}

function setIn(node: Json, path: PathKey[], value: Json): Json {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(node)) {
    const copy = [...node];
    copy[head as number] = setIn(copy[head as number] ?? null, rest, value);
    return copy;
  }
  const obj = (node && typeof node === "object" ? node : {}) as Record<string, Json>;
  return { ...obj, [head as string]: setIn(obj[head as string] ?? null, rest, value) };
}

function EditorPage() {
  const queryClient = useQueryClient();
  const blocksQ = useQuery({ queryKey: ["content-blocks"], queryFn: () => getAllBlocks() });
  const layoutQ = useQuery({ queryKey: ["page-layout"], queryFn: () => getPageLayout() });

  const [state, setState] = useState<EditorState | null>(null);
  const [saved, setSaved] = useState<EditorState | null>(null);
  const [past, setPast] = useState<EditorState[]>([]);
  const [future, setFuture] = useState<EditorState[]>([]);
  const [tab, setTab] = useState<Tab>("cores");
  const [device, setDevice] = useState<"mobile" | "desktop">("mobile");
  const [saving, setSaving] = useState(false);
  const lastPush = useRef<{ key: string; at: number }>({ key: "", at: 0 });

  useEffect(() => {
    if (state || !blocksQ.data) return;
    const { [THEME_KEY]: theme, ...rest } = blocksQ.data;
    const initial = { theme: (theme ?? {}) as ThemeConfig, blocks: rest as Record<string, Json> };
    setState(initial);
    setSaved(initial);
  }, [blocksQ.data, state]);

  const update = useCallback((fn: (s: EditorState) => EditorState, coalesceKey = "") => {
    setState((prev) => {
      if (!prev) return prev;
      const now = Date.now();
      const coalesce =
        coalesceKey && lastPush.current.key === coalesceKey && now - lastPush.current.at < 800;
      lastPush.current = { key: coalesceKey, at: now };
      if (!coalesce) setPast((p) => [...p.slice(-80), prev]);
      setFuture([]);
      return fn(prev);
    });
  }, []);

  const undo = () => {
    if (!state || past.length === 0) return;
    setFuture((f) => [state, ...f]);
    setState(past[past.length - 1]!);
    setPast((p) => p.slice(0, -1));
    lastPush.current = { key: "", at: 0 };
  };
  const redo = () => {
    if (!state || future.length === 0) return;
    setPast((p) => [...p, state]);
    setState(future[0]!);
    setFuture((f) => f.slice(1));
    lastPush.current = { key: "", at: 0 };
  };

  const onTextChange = useCallback(
    (path: PathKey[], value: string) => {
      update((s) => ({ ...s, blocks: setIn(s.blocks, path, value) as Record<string, Json> }));
    },
    [update],
  );

  const dirty = useMemo(
    () => !!state && !!saved && JSON.stringify(state) !== JSON.stringify(saved),
    [state, saved],
  );

  async function save() {
    if (!state || !saved) return;
    setSaving(true);
    try {
      if (JSON.stringify(state.theme) !== JSON.stringify(saved.theme)) {
        await saveBlock({ data: { blockKey: THEME_KEY, content: state.theme as BlockContent } });
      }
      for (const [key, content] of Object.entries(state.blocks)) {
        if (!SECTIONS[key]) continue;
        if (JSON.stringify(content) !== JSON.stringify(saved.blocks[key])) {
          await saveBlock({ data: { blockKey: key, content: content as BlockContent } });
        }
      }
      setSaved(state);
      await queryClient.invalidateQueries({ queryKey: ["content-blocks"] });
      toast.success("Alterações salvas! Já estão na página.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Não foi possível salvar.");
    } finally {
      setSaving(false);
    }
  }

  function restoreDefaults() {
    if (!window.confirm("Restaurar cores, fontes e estilos originais? Os textos não serão alterados.")) return;
    update((s) => ({ ...s, theme: {} }));
  }

  if (!state || !layoutQ.data) {
    return <p className="text-sm text-muted-foreground">Carregando editor…</p>;
  }

  const theme = state.theme;
  const colors = { ...DEFAULT_COLORS, ...(theme.colors ?? {}) };
  const setColor = (k: ColorKey, v: string | undefined) =>
    update((s) => {
      const next = { ...(s.theme.colors ?? {}) };
      if (v === undefined) delete next[k];
      else next[k] = v;
      return { ...s, theme: { ...s.theme, colors: next } };
    }, `color-${k}`);
  const setStyle = (g: string, patch: Partial<TextStyle> | null) =>
    update((s) => {
      const styles = { ...(s.theme.styles ?? {}) } as Record<string, TextStyle>;
      if (patch === null) delete styles[g];
      else styles[g] = { ...(styles[g] ?? {}), ...patch };
      return { ...s, theme: { ...s.theme, styles } };
    }, `style-${g}-${patch ? Object.keys(patch).join() : ""}`);

  const layout = layoutQ.data.filter((r) => r.enabled && SECTIONS[r.block_key]);
  const fullPreview = tab === "preview";

  return (
    <div className="-m-4 flex min-h-[calc(100vh-2rem)] flex-col md:-m-8">
      <link rel="stylesheet" href={allFontsUrl()} />
      <FormatToolbar accent={colors.accent} />
      <div className="sticky top-0 z-40 flex flex-wrap items-center gap-2 border-b border-border bg-card px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${tab === t.key ? "bg-accent font-semibold text-foreground" : "text-muted-foreground hover:bg-accent"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={undo} disabled={past.length === 0}>↶ Desfazer</Button>
          <Button variant="outline" size="sm" onClick={redo} disabled={future.length === 0}>↷ Refazer</Button>
          <Button variant="outline" size="sm" onClick={restoreDefaults}>Restaurar padrão</Button>
          <Button size="sm" onClick={() => void save()} disabled={!dirty || saving}>
            {saving ? "Salvando…" : dirty ? "Salvar alterações" : "Tudo salvo"}
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row">
        {!fullPreview ? (
          <aside className="w-full shrink-0 space-y-4 overflow-y-auto border-b border-border bg-card p-4 lg:max-h-[calc(100vh-8rem)] lg:w-96 lg:border-b-0 lg:border-r">
            {tab === "cores" ? (
              <>
                <h2 className="font-semibold text-foreground">Paletas prontas</h2>
                <div className="grid grid-cols-2 gap-2">
                  {PALETTES.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => update((s) => ({ ...s, theme: { ...s.theme, colors: { ...p.colors } } }))}
                      className="rounded-lg border border-border p-2 text-left text-xs hover:bg-accent"
                    >
                      <div className="mb-1 flex h-5 overflow-hidden rounded">
                        {[p.colors.primary, p.colors.secondary, p.colors.tertiary, p.colors.accent, p.colors.background].map((c, i) => (
                          <span key={i} className="flex-1" style={{ background: c }} />
                        ))}
                      </div>
                      {p.name}
                    </button>
                  ))}
                </div>
                <h2 className="pt-2 font-semibold text-foreground">Cores da Página</h2>
                <div className="space-y-2">
                  {COLOR_KEYS.map(({ key, label }) => (
                    <div key={key} className="flex items-center gap-2">
                      <input
                        type="color"
                        value={colors[key]}
                        onChange={(e) => setColor(key, e.target.value)}
                        className="h-9 w-10 shrink-0 cursor-pointer rounded border border-input"
                        aria-label={label}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-foreground">{label}</p>
                        <Input
                          className="h-7 text-xs"
                          defaultValue={colors[key]}
                          onChange={(e) => {
                            const v = e.target.value.trim();
                            if (/^#[0-9a-f]{6}$/i.test(v)) setColor(key, v);
                          }}
                          key={colors[key]}
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Restaurar cor padrão"
                        disabled={!theme.colors?.[key]}
                        onClick={() => setColor(key, undefined)}
                      >
                        ↺
                      </Button>
                    </div>
                  ))}
                </div>
              </>
            ) : null}

            {tab === "fontes" ? (
              <>
                <h2 className="font-semibold text-foreground">Tipografia</h2>
                {FONT_GROUPS.map((g) => (
                  <div key={g.key} className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{g.label}</p>
                    <select
                      className="w-full rounded-md border border-input bg-background p-2 text-sm"
                      style={{ fontFamily: theme.fonts?.[g.key] }}
                      value={theme.fonts?.[g.key] ?? ""}
                      onChange={(e) =>
                        update((s) => {
                          const fonts = { ...(s.theme.fonts ?? {}) };
                          if (e.target.value) fonts[g.key] = e.target.value;
                          else delete fonts[g.key];
                          return { ...s, theme: { ...s.theme, fonts } };
                        })
                      }
                    >
                      <option value="">Padrão atual</option>
                      {FONTS.map((f) => (
                        <option key={f.name} value={f.name} style={{ fontFamily: f.name }}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </>
            ) : null}

            {tab === "estilos" ? (
              <>
                <h2 className="font-semibold text-foreground">Tamanhos e espaçamentos</h2>
                {STYLE_GROUPS.map((g) => {
                  const st = theme.styles?.[g.key] ?? {};
                  return (
                    <div key={g.key} className="space-y-2 rounded-lg border border-border p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-foreground">{g.label}</p>
                        <Button variant="ghost" size="sm" onClick={() => setStyle(g.key, null)}>↺ Padrão</Button>
                      </div>
                      <Range label="Tamanho da fonte" unit="px" min={10} max={64} step={1} value={st.size} onChange={(v) => setStyle(g.key, { size: v })} />
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Peso da fonte</p>
                        <div className="flex flex-wrap gap-1">
                          {[300, 400, 500, 600, 700, 800, 900].map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() => setStyle(g.key, { weight: w })}
                              className={`rounded border px-2 py-1 text-xs ${st.weight === w ? "border-primary bg-accent" : "border-border"}`}
                              style={{ fontWeight: w }}
                            >
                              {w}
                            </button>
                          ))}
                        </div>
                      </div>
                      <Range label="Altura da linha" unit="" min={1} max={2.5} step={0.05} value={st.lineHeight} onChange={(v) => setStyle(g.key, { lineHeight: v })} />
                      <Range label="Espaçamento entre letras" unit="px" min={-2} max={8} step={0.5} value={st.letterSpacing} onChange={(v) => setStyle(g.key, { letterSpacing: v })} />
                    </div>
                  );
                })}
              </>
            ) : null}

            {tab === "textos" ? (
              <div className="space-y-3 text-sm text-foreground">
                <h2 className="font-semibold">Editar textos na página</h2>
                <p className="text-muted-foreground">
                  Passe o mouse sobre um texto na pré-visualização: ele ganha um contorno. Clique para
                  escrever direto nele.
                </p>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  <li>Selecione uma palavra ou trecho para abrir a barra de formatação.</li>
                  <li>Clique com o botão direito para o menu completo (cor, tamanho, fonte, alinhamento, espaçamento, destaque).</li>
                  <li>Atalhos: Ctrl+B negrito, Ctrl+I itálico, Ctrl+U sublinhado.</li>
                  <li>Clique fora do texto para confirmar. Use Desfazer se precisar.</li>
                </ul>
                <p className="text-muted-foreground">
                  Imagens, links e listas continuam sendo editados em cada bloco no menu lateral.
                </p>
              </div>
            ) : null}
          </aside>
        ) : null}

        <div className="flex-1 overflow-y-auto bg-muted/50 p-4 lg:max-h-[calc(100vh-8rem)]">
          <div className="mb-3 flex justify-center gap-2">
            <Button variant={device === "mobile" ? "default" : "outline"} size="sm" onClick={() => setDevice("mobile")}>📱 Celular</Button>
            <Button variant={device === "desktop" ? "default" : "outline"} size="sm" onClick={() => setDevice("desktop")}>🖥 Computador</Button>
          </div>
          <div
            className={`mx-auto overflow-hidden rounded-xl shadow-xl ring-1 ring-border transition-all ${device === "mobile" ? "max-w-[400px]" : "max-w-full"} ${tab === "textos" ? "vt-editing" : ""}`}
          >
            <ThemeStyle theme={theme} />
            <EditProvider enabled={tab === "textos"} root={state.blocks} onChange={onTextChange}>
              <main className="vt-theme min-h-screen bg-ve-bg">
                <PageFrame blocks={state.blocks as Record<string, BlockContent | undefined>}>
                  {layout.map((row) => {
                    const Section = SECTIONS[row.block_key]!;
                    return (
                      <Section key={row.block_key} content={state.blocks[row.block_key] as BlockContent | undefined} />
                    );
                  })}
                </PageFrame>
              </main>
            </EditProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

function Range({
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number | undefined;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="flex justify-between text-xs text-muted-foreground">
        {label}
        <span>{value !== undefined ? `${value}${unit}` : "padrão"}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value ?? min}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-primary"
      />
    </label>
  );
}
