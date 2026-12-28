const STORAGE_KEY = "vdo_utm";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

export type StoredUtm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export function getStoredUtm(): StoredUtm {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as StoredUtm;
  } catch {
    return {};
  }
}

export function captureUtm(): StoredUtm {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const found: StoredUtm = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) found[key] = value;
    }
    if (Object.keys(found).length === 0) return getStoredUtm();
    const merged = { ...getStoredUtm(), ...found };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return getStoredUtm();
  }
}

/** UTMs mapeados para os nomes de campo usados nos eventos de tracking. */
export function utmEventFields(): Record<string, string> {
  const utm = getStoredUtm();
  const fields: Record<string, string> = {};
  if (utm.utm_source) fields["source"] = utm.utm_source;
  if (utm.utm_medium) fields["medium"] = utm.utm_medium;
  if (utm.utm_campaign) fields["campaign"] = utm.utm_campaign;
  if (utm.utm_content) fields["content"] = utm.utm_content;
  if (utm.utm_term) fields["term"] = utm.utm_term;
  if (utm.fbclid) fields["fbclid"] = utm.fbclid;
  return fields;
}

const ZUPTOS_CHECKOUT_HOST = "app.zuptos.com.br";

/**
 * O script da Zuptos só acompanha links <a>, e os botões da página redirecionam por código.
 * Aqui o endereço do checkout da Zuptos recebe os mesmos parâmetros de rastreamento.
 */
function decorateForZuptos(url: string): string {
  if (typeof window === "undefined") return url;
  const zt = (window as { zt?: { decorate?: (url: string) => string } }).zt;
  if (!zt?.decorate) return url;
  try {
    return new URL(url).host === ZUPTOS_CHECKOUT_HOST ? zt.decorate(url) : url;
  } catch {
    return url;
  }
}

export function appendUtmToUrl(url: string): string {
  if (!url || url === "#") return url;
  const utm = getStoredUtm();
  const entries = Object.entries(utm).filter(([, v]) => typeof v === "string" && v);
  if (entries.length === 0) return decorateForZuptos(url);
  try {
    const base = typeof window !== "undefined" ? window.location.href : undefined;
    const parsed = new URL(url, base);
    for (const [key, value] of entries) parsed.searchParams.set(key, value as string);
    return decorateForZuptos(parsed.toString());
  } catch {
    return url;
  }
}
