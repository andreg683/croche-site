import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Json } from "@/lib/blocks";
import { toRichHtml } from "@/lib/rich-text";

export type PathKey = string | number;

interface EditCtx {
  enabled: boolean;
  root: Record<string, Json>;
  onChange: (path: PathKey[], value: string) => void;
}

const Ctx = createContext<EditCtx | null>(null);

export function EditProvider({
  enabled,
  root,
  onChange,
  children,
}: EditCtx & { children: ReactNode }) {
  const value = useMemo(() => ({ enabled, root, onChange }), [enabled, root, onChange]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function findPath(node: unknown, target: unknown, path: PathKey[] = []): PathKey[] | null {
  if (node === target) return path;
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      const p = findPath(node[i], target, [...path, i]);
      if (p) return p;
    }
    return null;
  }
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    if (v && typeof v === "object") {
      const p = findPath(v, target, [...path, k]);
      if (p) return p;
    }
  }
  return null;
}

/** Renders an editable text value: c = parent object/array, k = key/index inside it. */
export function T({ c, k }: { c: unknown; k: PathKey }) {
  const ctx = useContext(Ctx);
  let raw: unknown = c && typeof c === "object" ? (c as Record<PathKey, unknown>)[k] : undefined;
  let subKey: string | null = null;
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    raw = (raw as Record<string, unknown>)["text"];
    subKey = "text";
  }
  const value = typeof raw === "string" ? raw : "";
  const html = toRichHtml(value);

  if (!ctx?.enabled) {
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <span
      data-vt-edit=""
      contentEditable
      suppressContentEditableWarning
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      onBlur={(e) => {
        const next = e.currentTarget.innerHTML;
        if (next === html) return;
        const base = findPath(ctx.root, c);
        if (!base) return;
        ctx.onChange(subKey ? [...base, k, subKey] : [...base, k], next);
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
