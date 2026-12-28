const RETRY_KEY = "asset_recovery_at";
const RETRY_INTERVAL_MS = 60_000;

/**
 * Durante a troca de versão um arquivo pode responder 404 por alguns segundos, e a hospedagem
 * manda o navegador guardar essa resposta. Aqui os arquivos são buscados de novo, ignorando o
 * cache, e a página recarrega (no máximo uma vez por minuto, para nunca entrar em ciclo).
 */
async function recover() {
  try {
    const last = Number(window.sessionStorage.getItem(RETRY_KEY) ?? 0);
    if (Date.now() - last < RETRY_INTERVAL_MS) return;
    window.sessionStorage.setItem(RETRY_KEY, String(Date.now()));
  } catch {
    return;
  }
  const urls = new Set(
    performance
      .getEntriesByType("resource")
      .map((entry) => entry.name)
      .filter((url) => url.startsWith(`${window.location.origin}/assets/`) && url.endsWith(".js")),
  );
  document
    .querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"]')
    .forEach((link) => urls.add(link.href));
  await Promise.allSettled([...urls].map((url) => fetch(url, { cache: "reload" })));
  window.location.reload();
}

export function installAssetRecovery() {
  if (typeof window === "undefined") return;
  window.addEventListener("vite:preloadError", () => void recover());
}
