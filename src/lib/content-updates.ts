import type { BlockContent, Json } from "@/lib/blocks";

/**
 * Textos alterados em 23/12/2026 pelo código, sem acesso ao banco.
 * Cada par é [texto ANTIGO salvo no banco, texto novo]. Só troca quando o banco ainda tem o
 * texto antigo; qualquer outro texto salvo pelo admin prevalece.
 * Pode ser removido quando o banco já tiver os textos novos.
 */
const TEXT_UPDATES: Record<string, [string, string][]> = {
  hero: [
    [
      "Tenha acesso a mais de *301 receitas* diferentes de *bolsas de crochê* para fazer sua primeira bolsa, oferecer novos modelos às suas clientes e trabalhar de casa para faturar *até R$ 5 mil por mês*.",
      "Salvou a foto de uma bolsa linda? *Aqui está a receita.*",
    ],
    [
      "Escolha sua próxima bolsa entre as 301 Receitas de Bolsas de Crochê. Encontre um modelo para usar, presentear ou fazer por encomenda e acompanhe a receita enquanto tece.",
      "301 receitas de bolsas de crochê, com medidas, montagem e acabamento. Faça para usar, presentear ou vender e faturar até R$ 2.500 por mês.",
    ],
    ["/images/croche-hero.webp", "/images/bolsas-hero.webp"],
  ],
  para_quem: [
    [
      "Salvou a foto de uma bolsa linda, *mas cadê a receita?*",
      "Chega de procurar receita *em vários lugares.*",
    ],
  ],
  quais_projetos: [
    [
      "Conheça o básico, pratique com calma e explore a criatividade do trabalho artesanal.",
      "Escolha uma receita e faça a bolsa do seu jeito.",
    ],
    [
      "Imagens ilustrativas. O aprendizado depende da prática e do ritmo de cada pessoa. Agulhas, linhas e peças físicas não estão incluídas.",
      "Imagens ilustrativas. Agulhas, linhas e peças físicas não estão incluídas.",
    ],
  ],
  bonus: [
    [
      "SEU APRENDIZADO GANHA NOVAS POSSIBILIDADES NO PLANO COMPLETO.",
      "SUAS BOLSAS GANHAM NOVAS POSSIBILIDADES NO PLANO COMPLETO.",
    ],
    ["QUERO O PLANO COMPLETO", "QUERO MINHAS 301 RECEITAS"],
  ],
  planos: [
    ["Diferente modelos e estilos", "Diferentes modelos e estilos"],
    [
      "Seu guia de crochê para iniciantes acompanhado de quatro materiais complementares.",
      "A coleção com 301 receitas acompanhada de quatro materiais complementares.",
    ],
    [
      "O primeiro passo para aprender crochê do zero.",
      "A coleção com 301 receitas de bolsas de crochê.",
    ],
  ],
  garantia: [
    ["QUERO APRENDER CROCHÊ", "QUERO MINHAS 301 RECEITAS"],
  ],
  fechamento: [
    ["Seu primeiro ponto pode ser *um novo começo.*", "Sua próxima bolsa *começa aqui.*"],
    [
      "Comece a aprender crochê com um guia visual e passo a passo. Explore uma nova habilidade e descubra possibilidades para criar com suas próprias mãos.",
      "Escolha um modelo, separe o fio e acompanhe a receita até o acabamento. Quando quiser fazer uma bolsa nova, é só voltar à coleção.",
    ],
    ["QUERO APRENDER CROCHÊ", "QUERO MINHAS 301 RECEITAS"],
  ],
};

/** Preço antigo salvo no banco → preço atual. O antigo aparece riscado como comparação. */
const PRICE_UPDATES: Record<string, string> = {
  "R$ 37,90": "R$ 19,90",
  "R$ 13,90": "R$ 12,90",
};

const GUARANTEE_ITEM = "Garantia de 7 dias";

function replaceTexts(value: Json, map: Map<string, string>): Json {
  if (typeof value === "string") return map.get(value.trim()) ?? value;
  if (Array.isArray(value)) return value.map((v) => replaceTexts(v, map));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replaceTexts(v, map)]));
  }
  return value;
}

function updatePlan(plan: Json): Json {
  if (!plan || typeof plan !== "object" || Array.isArray(plan)) return plan;
  const next = { ...plan };
  // O mockup salvo mostra um quinto bônus que não faz parte da oferta: volta o de quatro.
  if (String(next["image_url"] ?? "").endsWith("mockup-5-bonus.png")) {
    next["image_url"] = "/images/croche-kit.webp";
  }
  const price = typeof next["price"] === "string" ? next["price"].trim() : "";
  const newPrice = PRICE_UPDATES[price];
  if (newPrice) {
    next["price"] = newPrice;
    if (next["old_price"] === undefined) next["old_price"] = price;
  }
  const items = next["items"];
  // Plano Básico: a garantia vale para os dois planos, mas não estava na lista.
  if (Array.isArray(items) && items.join("|") === "301 Receitas de Bolsas de Crochê|Acesso imediato") {
    next["items"] = [...items, GUARANTEE_ITEM];
  }
  return next;
}

/**
 * As videoaulas saíram da oferta, mas continuam salvas no banco. A lista de bônus também
 * alimenta o Plano Completo, então desligar a seção não basta: o item é retirado aqui.
 */
function removeVideoLessons(blocks: Record<string, BlockContent>) {
  for (const key of ["bonus", "popup"]) {
    const block = blocks[key];
    const items = block?.["items"];
    if (!block || !Array.isArray(items)) continue;
    blocks[key] = { ...block, items: items.filter((i) => !/videoaula/i.test(JSON.stringify(i))) };
  }
  const bonuses = blocks["bonus"]?.["items"];
  const planos = blocks["planos"];
  if (planos && Array.isArray(planos["plans"]) && Array.isArray(bonuses) && bonuses.length === 4) {
    blocks["planos"] = {
      ...planos,
      plans: planos["plans"].map((plan) => {
        if (!plan || typeof plan !== "object" || Array.isArray(plan)) return plan;
        const highlight = plan["offer_highlight"];
        if (typeof highlight !== "string") return plan;
        return { ...plan, offer_highlight: highlight.replace(/\b5 BÔNUS/g, "4 BÔNUS") };
      }),
    };
  }
}

export function applyContentUpdates(
  blocks: Record<string, BlockContent>,
): Record<string, BlockContent> {
  const out = { ...blocks };
  for (const [key, pairs] of Object.entries(TEXT_UPDATES)) {
    if (out[key]) out[key] = replaceTexts(out[key], new Map(pairs)) as BlockContent;
  }
  const planos = out["planos"];
  if (planos && Array.isArray(planos["plans"])) {
    out["planos"] = { ...planos, plans: planos["plans"].map(updatePlan) };
  }
  removeVideoLessons(out);
  return out;
}
