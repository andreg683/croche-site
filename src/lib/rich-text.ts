// Restricted HTML for admin-formatted text. Works on server and client (no DOM).
const ALLOWED_TAGS = new Set(["b", "strong", "i", "em", "u", "s", "strike", "span", "br", "font", "mark"]);
const ALLOWED_STYLE_PROPS = new Set([
  "color",
  "background-color",
  "font-size",
  "font-weight",
  "font-style",
  "font-family",
  "text-decoration",
  "text-decoration-line",
  "text-align",
  "letter-spacing",
  "line-height",
  "display",
]);

function escapeHtml(text: string) {
  return text.replace(/&(?![a-z#0-9]+;)/gi, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function cleanStyle(style: string): string {
  return style
    .split(";")
    .map((decl) => {
      const idx = decl.indexOf(":");
      if (idx < 0) return "";
      const prop = decl.slice(0, idx).trim().toLowerCase();
      const value = decl.slice(idx + 1).trim();
      if (!ALLOWED_STYLE_PROPS.has(prop)) return "";
      if (/url\(|expression|javascript|[<>"]/i.test(value)) return "";
      return `${prop}: ${value}`;
    })
    .filter(Boolean)
    .join("; ");
}

function attr(attrs: string, name: string): string | undefined {
  const m = attrs.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? (m[2] ?? m[3]) : undefined;
}

export function sanitizeRichHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(\/?)([a-zA-Z0-9]+)([^>]*)>/g, (_m, close: string, rawTag: string, attrs: string) => {
      const tag = rawTag.toLowerCase();
      if (tag === "div" || tag === "p") return close ? "" : "<br>";
      if (!ALLOWED_TAGS.has(tag)) return "";
      if (close) return `</${tag}>`;
      if (tag === "br") return "<br>";
      const parts: string[] = [];
      const style = attr(attrs, "style");
      if (style) {
        const clean = cleanStyle(style);
        if (clean) parts.push(`style="${clean}"`);
      }
      if (tag === "font") {
        const color = attr(attrs, "color");
        const face = attr(attrs, "face");
        const size = attr(attrs, "size");
        if (color && /^[#a-z0-9(),.\s%]+$/i.test(color)) parts.push(`color="${color}"`);
        if (face && /^[a-z0-9 ,'-]+$/i.test(face)) parts.push(`face="${face.replace(/'/g, "")}"`);
        if (size && /^[1-7]$/.test(size)) parts.push(`size="${size}"`);
      }
      return `<${tag}${parts.length ? " " + parts.join(" ") : ""}>`;
    })
    .replace(/(<br>)+$/, "");
}

/** Converts stored text (plain with *highlight* or restricted HTML) to safe HTML. */
export function toRichHtml(value: string): string {
  if (/<[a-z/][^>]*>/i.test(value)) return sanitizeRichHtml(value);
  return escapeHtml(value)
    .split("*")
    .map((part, i) => (i % 2 === 1 ? `<span class="text-brand-green">${part}</span>` : part))
    .join("")
    .replace(/\n/g, "<br>");
}

export function isPlainText(value: string) {
  return !/<[a-z/][^>]*>/i.test(value);
}
