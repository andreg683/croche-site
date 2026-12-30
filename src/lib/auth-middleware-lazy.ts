import { createMiddleware } from "@tanstack/react-start";

/** O Supabase guarda a sessão do painel em `sb-<projeto>-auth-token`. */
function hasStoredSession(): boolean {
  try {
    return Object.keys(localStorage).some((k) => k.startsWith("sb-") && k.includes("-auth-token"));
  } catch {
    return false;
  }
}

/**
 * Envia o login do painel nas chamadas ao servidor. O cliente do Supabase só é baixado
 * quando existe um login salvo, para não pesar na página de vendas.
 */
export const attachAdminAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
  if (!hasStoredSession()) return next();
  const { supabase } = await import("@/integrations/supabase/client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
