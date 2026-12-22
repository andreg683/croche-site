import type { BlockContent } from "@/lib/blocks";

/**
 * Preços alterados em 22/12/2026 sem acesso ao banco.
 * Só troca o valor ANTIGO salvo no banco; qualquer outro preço salvo pelo admin prevalece.
 * Pode ser removido quando o banco já tiver os valores novos.
 */
const PRICE_UPDATES: Record<string, string> = {
  "R$ 37,90": "R$ 19,90",
  "R$ 13,90": "R$ 12,90",
};

export function applyPriceUpdates(planos: BlockContent): BlockContent {
  const plans = planos["plans"];
  if (!Array.isArray(plans)) return planos;
  return {
    ...planos,
    plans: plans.map((plan) => {
      if (!plan || typeof plan !== "object" || Array.isArray(plan)) return plan;
      const price = plan["price"];
      const next = typeof price === "string" ? PRICE_UPDATES[price.trim()] : undefined;
      return next ? { ...plan, price: next } : plan;
    }),
  };
}
