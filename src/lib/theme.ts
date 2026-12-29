export const COLOR_KEYS = [
  { key: "primary", label: "Cor principal" },
  { key: "secondary", label: "Cor secundária" },
  { key: "tertiary", label: "Cor terciária" },
  { key: "accent", label: "Cor de destaque" },
  { key: "title", label: "Cor dos títulos" },
  { key: "text", label: "Cor dos textos" },
  { key: "textMuted", label: "Cor dos textos secundários" },
  { key: "button", label: "Cor dos botões" },
  { key: "buttonText", label: "Cor do texto dos botões" },
  { key: "background", label: "Cor dos fundos" },
  { key: "sectionBg", label: "Cor dos fundos das seções" },
  { key: "card", label: "Cor dos cards" },
  { key: "border", label: "Cor das bordas" },
  { key: "link", label: "Cor dos links" },
] as const;

export type ColorKey = (typeof COLOR_KEYS)[number]["key"];

/** Current look of the page (used as "default" for every color control). */
export const DEFAULT_COLORS: Record<ColorKey, string> = {
  primary: "#B32B18",
  secondary: "#6B1D12",
  tertiary: "#B32B18",
  accent: "#FBE6D6",
  title: "#241D18",
  text: "#4D3A30",
  textMuted: "#674F42",
  button: "#B32B18",
  buttonText: "#FFFFFF",
  background: "#FFF9EF",
  sectionBg: "#B32B18",
  card: "#FFFFFF",
  border: "#DBCAB6",
  link: "#B32B18",
};

export const FONT_GROUPS = [
  { key: "title", label: "Títulos", selector: ":is(h1,h2)" },
  { key: "subtitle", label: "Subtítulos", selector: ":is(h3, h1 + p, h2 + p)" },
  { key: "text", label: "Textos", selector: ":is(p, li, dd, footer p)" },
  { key: "button", label: "Botões", selector: ".vt-btn" },
  { key: "highlight", label: "Destaques", selector: ":is(.text-brand-green, .font-brand, .ve-hl)" },
] as const;

export type FontGroup = (typeof FONT_GROUPS)[number]["key"];

export const FONTS: { name: string; weights: string }[] = [
  { name: "Nunito", weights: "300;400;500;600;700;800;900" },
  { name: "Pacifico", weights: "400" },
  { name: "Inter", weights: "300;400;500;600;700;800;900" },
  { name: "Poppins", weights: "300;400;500;600;700;800;900" },
  { name: "Montserrat", weights: "300;400;500;600;700;800;900" },
  { name: "Roboto", weights: "300;400;500;700;900" },
  { name: "Open Sans", weights: "300;400;500;600;700;800" },
  { name: "Lato", weights: "300;400;700;900" },
  { name: "Oswald", weights: "300;400;500;600;700" },
  { name: "Raleway", weights: "300;400;500;600;700;800;900" },
  { name: "Playfair Display", weights: "400;500;600;700;800;900" },
  { name: "Bebas Neue", weights: "400" },
  { name: "Archivo", weights: "300;400;500;600;700;800;900" },
  { name: "Manrope", weights: "300;400;500;600;700;800" },
  { name: "DM Sans", weights: "300;400;500;600;700;800;900" },
  { name: "Merriweather", weights: "300;400;700;900" },
  { name: "Lora", weights: "400;500;600;700" },
];

export interface TextStyle {
  size?: number; // px
  weight?: number;
  lineHeight?: number; // multiplier
  letterSpacing?: number; // px
}

export const STYLE_GROUPS = [
  { key: "title", label: "Títulos" },
  { key: "subtitle", label: "Subtítulos" },
  { key: "text", label: "Textos" },
  { key: "button", label: "Botões" },
] as const;
export type StyleGroup = (typeof STYLE_GROUPS)[number]["key"];

export interface ThemeConfig {
  colors?: Partial<Record<ColorKey, string>>;
  fonts?: Partial<Record<FontGroup, string>>;
  styles?: Partial<Record<StyleGroup, TextStyle>>;
}

type Palette = { name: string; colors: Record<ColorKey, string> };

function palette(
  name: string,
  p: {
    primary: string;
    secondary: string;
    tertiary: string;
    accent: string;
    bg: string;
    section: string;
    card: string;
    text: string;
    muted: string;
    border: string;
    buttonText?: string;
  },
): Palette {
  return {
    name,
    colors: {
      primary: p.primary,
      secondary: p.secondary,
      tertiary: p.tertiary,
      accent: p.accent,
      title: p.text,
      text: p.text,
      textMuted: p.muted,
      button: p.primary,
      buttonText: p.buttonText ?? "#ffffff",
      background: p.bg,
      sectionBg: p.section,
      card: p.card,
      border: p.border,
      link: p.primary,
    },
  };
}

export const PALETTES: Palette[] = [
  { name: "Original Tudo na Air Fryer", colors: DEFAULT_COLORS },
  palette("Azul profissional", {
    primary: "#1d6fd8",
    secondary: "#14335c",
    tertiary: "#7fb2f0",
    accent: "#ffd84d",
    bg: "#f5f8fc",
    section: "#e8f0fa",
    card: "#ffffff",
    text: "#14335c",
    muted: "#4f6787",
    border: "#d5e1f0",
  }),
  palette("Azul premium", {
    primary: "#2448c7",
    secondary: "#0e1e4f",
    tertiary: "#8aa2ff",
    accent: "#c7d4ff",
    bg: "#f4f6fd",
    section: "#e6ebfb",
    card: "#ffffff",
    text: "#0e1e4f",
    muted: "#4a5885",
    border: "#d3dbf5",
  }),
  palette("Azul escuro + dourado", {
    primary: "#c9a227",
    secondary: "#0f1f3d",
    tertiary: "#e3c46a",
    accent: "#f2d77a",
    bg: "#f7f4ea",
    section: "#ece6d3",
    card: "#ffffff",
    text: "#0f1f3d",
    muted: "#4b5674",
    border: "#e2d9bd",
    buttonText: "#0f1f3d",
  }),
  palette("Preto + dourado", {
    primary: "#d4af37",
    secondary: "#111111",
    tertiary: "#a8862b",
    accent: "#f0d27a",
    bg: "#faf7ef",
    section: "#efe9da",
    card: "#ffffff",
    text: "#111111",
    muted: "#555048",
    border: "#e5dcc4",
    buttonText: "#111111",
  }),
  palette("Preto + vermelho", {
    primary: "#d62828",
    secondary: "#141414",
    tertiary: "#ff6b6b",
    accent: "#ffd6d6",
    bg: "#fafafa",
    section: "#f1eded",
    card: "#ffffff",
    text: "#141414",
    muted: "#5a5a5a",
    border: "#e5dede",
  }),
  palette("Preto + branco", {
    primary: "#111111",
    secondary: "#111111",
    tertiary: "#888888",
    accent: "#e6e6e6",
    bg: "#ffffff",
    section: "#f3f3f3",
    card: "#ffffff",
    text: "#111111",
    muted: "#5c5c5c",
    border: "#e2e2e2",
  }),
  palette("Verde + branco", {
    primary: "#16a34a",
    secondary: "#14532d",
    tertiary: "#86efac",
    accent: "#fde047",
    bg: "#ffffff",
    section: "#effaf2",
    card: "#ffffff",
    text: "#14532d",
    muted: "#4d6b57",
    border: "#d6eedd",
  }),
  palette("Verde + preto", {
    primary: "#22c55e",
    secondary: "#0b0f0c",
    tertiary: "#4ade80",
    accent: "#bbf7d0",
    bg: "#f6f8f6",
    section: "#e9efe9",
    card: "#ffffff",
    text: "#0b0f0c",
    muted: "#4a554c",
    border: "#d9e2da",
    buttonText: "#0b0f0c",
  }),
  palette("Roxo + branco", {
    primary: "#7c3aed",
    secondary: "#2e1065",
    tertiary: "#c4b5fd",
    accent: "#fde68a",
    bg: "#ffffff",
    section: "#f4f0fd",
    card: "#ffffff",
    text: "#2e1065",
    muted: "#5d4d85",
    border: "#e4dcf7",
  }),
  palette("Laranja + preto", {
    primary: "#f97316",
    secondary: "#111111",
    tertiary: "#fdba74",
    accent: "#ffedd5",
    bg: "#fffaf5",
    section: "#fdf0e3",
    card: "#ffffff",
    text: "#111111",
    muted: "#5a5047",
    border: "#f2e1cf",
  }),
  palette("Vermelho + branco", {
    primary: "#dc2626",
    secondary: "#7f1d1d",
    tertiary: "#fca5a5",
    accent: "#fef08a",
    bg: "#ffffff",
    section: "#fdf1f1",
    card: "#ffffff",
    text: "#3b0d0d",
    muted: "#7a4a4a",
    border: "#f5dada",
  }),
  palette("Azul + amarelo", {
    primary: "#1e40af",
    secondary: "#0b1f4b",
    tertiary: "#facc15",
    accent: "#fde047",
    bg: "#fffdf3",
    section: "#fdf6d8",
    card: "#ffffff",
    text: "#0b1f4b",
    muted: "#47557a",
    border: "#efe5bb",
  }),
];

/** Color key -> CSS variable used by the sales page design. */
const COLOR_VARS: Record<ColorKey, string> = {
  primary: "--ve-blue",
  secondary: "--ve-footer",
  tertiary: "--ve-blue-light",
  accent: "--ve-accent",
  title: "--ve-title",
  text: "--ve-text",
  textMuted: "--ve-muted",
  button: "--ve-button",
  buttonText: "--ve-button-text",
  background: "--ve-bg",
  sectionBg: "--ve-bg-2",
  card: "--ve-card",
  border: "--ve-border",
  link: "--ve-link",
};

const fontStack = (name: string) => `"${name}", ui-sans-serif, system-ui, sans-serif`;

/** CSS overrides scoped to `.vt-theme`. Only values the admin changed are emitted. */
export function themeToCss(theme: ThemeConfig | undefined): string {
  if (!theme) return "";
  const c = theme.colors ?? {};
  const S = ".vt-theme";
  const out: string[] = [];
  const vars: string[] = [];
  for (const [key, cssVar] of Object.entries(COLOR_VARS) as [ColorKey, string][]) {
    const v = c[key];
    if (v && /^#[0-9a-fA-F]{3,8}$/.test(v)) vars.push(`${cssVar}:${v}`);
  }
  if (vars.length) out.push(`${S}{${vars.join(";")}}`);

  const fonts = theme.fonts ?? {};
  for (const g of FONT_GROUPS) {
    const f = fonts[g.key];
    if (!f) continue;
    if (g.key === "text") out.push(`${S}{font-family:${fontStack(f)}}`);
    out.push(`${S} ${g.selector}{font-family:${fontStack(f)}}`);
  }

  const styles = theme.styles ?? {};
  const styleSel: Record<StyleGroup, string> = {
    title: ":is(h1,h2)",
    subtitle: ":is(h3, h1 + p, h2 + p)",
    text: ":is(p, li)",
    button: ".vt-btn",
  };
  for (const g of STYLE_GROUPS) {
    const st = styles[g.key];
    if (!st) continue;
    const d: string[] = [];
    if (st.size) d.push(`font-size:${st.size}px !important`);
    if (st.weight) d.push(`font-weight:${st.weight} !important`);
    if (st.lineHeight) d.push(`line-height:${st.lineHeight} !important`);
    if (st.letterSpacing !== undefined) d.push(`letter-spacing:${st.letterSpacing}px !important`);
    if (d.length) out.push(`${S} ${styleSel[g.key]}{${d.join(";")}}`);
  }
  return out.join("\n");
}

export function themeFontsUrl(theme: ThemeConfig | undefined): string | null {
  const used = new Set(Object.values(theme?.fonts ?? {}).filter(Boolean) as string[]);
  const families = FONTS.filter(
    (f) => used.has(f.name) && f.name !== "Nunito" && f.name !== "Lora" && f.name !== "Lato",
  );
  if (!families.length) return null;
  return (
    "https://fonts.googleapis.com/css2?" +
    families.map((f) => `family=${f.name.replace(/ /g, "+")}:wght@${f.weights}`).join("&") +
    "&display=swap"
  );
}

export function allFontsUrl(): string {
  return (
    "https://fonts.googleapis.com/css2?" +
    FONTS.map((f) => `family=${f.name.replace(/ /g, "+")}:wght@${f.weights}`).join("&") +
    "&display=swap"
  );
}
