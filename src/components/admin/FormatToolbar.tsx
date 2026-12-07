import { useEffect, useRef, useState } from "react";
import { FONTS } from "@/lib/theme";

let savedRange: Range | null = null;
let activeEl: HTMLElement | null = null;

function editableOf(node: Node | null): HTMLElement | null {
  let n: Node | null = node;
  while (n) {
    if (n instanceof HTMLElement && n.hasAttribute("data-vt-edit")) return n;
    n = n.parentNode;
  }
  return null;
}

function restore() {
  if (!activeEl) return false;
  activeEl.focus();
  if (savedRange) {
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(savedRange);
  }
  return true;
}

function commit() {
  if (!activeEl) return;
  activeEl.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
}

function exec(cmd: string, value?: string) {
  if (!restore()) return;
  document.execCommand("styleWithCSS", false, cmd === "fontSize" ? "false" : "true");
  document.execCommand(cmd, false, value);
  commit();
}

function hasSelection() {
  return !!savedRange && !savedRange.collapsed;
}

/** Applies a block-level style to the whole text element (alignment, spacing). */
function wrapWhole(style: string) {
  if (!activeEl) return;
  const first = activeEl.firstElementChild as HTMLElement | null;
  const onlyWrapper =
    first && activeEl.childNodes.length === 1 && first.tagName === "SPAN" && first.style.display === "block";
  const inner = onlyWrapper ? first.innerHTML : activeEl.innerHTML;
  const existing = onlyWrapper ? first.getAttribute("style") ?? "" : "display: block";
  const [prop] = style.split(":");
  const kept = existing
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith(prop!.trim()));
  activeEl.innerHTML = `<span style="${[...kept, style].join("; ")}">${inner}</span>`;
  commit();
}

function clearFormatting() {
  if (!activeEl) return;
  if (hasSelection()) {
    exec("removeFormat");
    return;
  }
  activeEl.innerHTML = activeEl.textContent ?? "";
  commit();
}

const btn =
  "h-8 min-w-8 rounded-md px-2 text-sm text-foreground hover:bg-accent border border-transparent hover:border-border";

export function FormatToolbar({ accent }: { accent: string }) {
  const [pos, setPos] = useState<{ x: number; y: number; menu: boolean } | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onSelection() {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const el = editableOf(range.commonAncestorContainer);
      if (!el) return;
      activeEl = el;
      savedRange = range.cloneRange();
      if (!range.collapsed) {
        const rect = range.getBoundingClientRect();
        setPos((p) => (p?.menu ? p : { x: rect.left + rect.width / 2, y: rect.top - 8, menu: false }));
      }
    }
    function onContext(e: MouseEvent) {
      const el = editableOf(e.target as Node);
      if (!el) return;
      e.preventDefault();
      activeEl = el;
      const sel = window.getSelection();
      if (sel && sel.rangeCount && editableOf(sel.getRangeAt(0).commonAncestorContainer) === el) {
        savedRange = sel.getRangeAt(0).cloneRange();
      } else {
        savedRange = null;
      }
      setPos({ x: e.clientX, y: e.clientY, menu: true });
    }
    function onDown(e: MouseEvent) {
      if (ref.current?.contains(e.target as Node)) return;
      if (!editableOf(e.target as Node)) setPos(null);
      else setPos((p) => (p?.menu ? null : p));
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setPos(null);
    }
    document.addEventListener("selectionchange", onSelection);
    document.addEventListener("contextmenu", onContext);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("selectionchange", onSelection);
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!pos) return null;

  const keep = (e: React.MouseEvent) => e.preventDefault();
  const style = pos.menu
    ? { left: Math.min(pos.x, window.innerWidth - 300), top: Math.min(pos.y, window.innerHeight - 380) }
    : { left: Math.max(8, pos.x - 260), top: Math.max(8, pos.y - 96) };

  return (
    <div
      ref={ref}
      className="fixed z-[100] w-[290px] space-y-2 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-2xl"
      style={style}
    >
      <div className="flex flex-wrap gap-1">
        <button type="button" className={`${btn} font-bold`} onMouseDown={keep} onClick={() => exec("bold")} title="Negrito (Ctrl+B)">B</button>
        <button type="button" className={`${btn} italic`} onMouseDown={keep} onClick={() => exec("italic")} title="Itálico (Ctrl+I)">I</button>
        <button type="button" className={`${btn} underline`} onMouseDown={keep} onClick={() => exec("underline")} title="Sublinhado (Ctrl+U)">U</button>
        <button type="button" className={`${btn} line-through`} onMouseDown={keep} onClick={() => exec("strikeThrough")} title="Tachado">S</button>
        <button type="button" className={btn} onMouseDown={keep} onClick={() => exec("hiliteColor", accent)} title="Criar destaque">🖍 Destaque</button>
        <button type="button" className={btn} onMouseDown={keep} onClick={clearFormatting} title="Remover formatação">✕ Limpar</button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2">
          Cor
          <input type="color" defaultValue="#2f8a4c" className="h-7 w-10 cursor-pointer" onChange={(e) => exec("foreColor", e.target.value)} />
        </label>
        <label className="flex items-center gap-2">
          Fundo
          <input type="color" defaultValue="#f1d14a" className="h-7 w-10 cursor-pointer" onChange={(e) => exec("hiliteColor", e.target.value)} />
        </label>
        <label className="col-span-1 flex flex-col gap-1">
          Tamanho
          <select className="rounded border border-input bg-background p-1" defaultValue="" onChange={(e) => e.target.value && exec("fontSize", e.target.value)}>
            <option value="">—</option>
            <option value="2">Pequeno</option>
            <option value="3">Normal</option>
            <option value="4">Médio</option>
            <option value="5">Grande</option>
            <option value="6">Muito grande</option>
            <option value="7">Enorme</option>
          </select>
        </label>
        <label className="col-span-1 flex flex-col gap-1">
          Fonte
          <select className="rounded border border-input bg-background p-1" defaultValue="" onChange={(e) => e.target.value && exec("fontName", e.target.value)}>
            <option value="">—</option>
            {FONTS.map((f) => (
              <option key={f.name} value={f.name} style={{ fontFamily: f.name }}>{f.name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-1 text-xs">
        <span className="mr-1 text-muted-foreground">Alinhar:</span>
        {(["left", "center", "right", "justify"] as const).map((a) => (
          <button key={a} type="button" className={btn} onMouseDown={keep} onClick={() => wrapWhole(`text-align: ${a}`)}>
            {{ left: "⬅", center: "↔", right: "➡", justify: "☰" }[a]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1 text-xs">
        <span className="mr-1 text-muted-foreground">Espaçamento:</span>
        {[0, 1, 2, 4].map((n) => (
          <button key={n} type="button" className={btn} onMouseDown={keep} onClick={() => wrapWhole(`letter-spacing: ${n}px`)}>
            {n}px
          </button>
        ))}
        {[1.2, 1.5, 2].map((n) => (
          <button key={n} type="button" className={btn} onMouseDown={keep} onClick={() => wrapWhole(`line-height: ${n}`)}>
            ↕{n}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-muted-foreground">
        Selecione um trecho para formatar só ele. Atalhos: Ctrl+B, Ctrl+I, Ctrl+U.
      </p>
    </div>
  );
}
