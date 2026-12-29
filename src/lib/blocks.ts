import { AIRFRYER_CONTENT } from "@/lib/airfryer-content";

export type FieldType = "text" | "textarea" | "image" | "list" | "stringlist" | "deadline";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  itemLabel?: string;
  fields?: FieldDef[];
}

export interface BlockDef {
  key: string;
  label: string;
  fields: FieldDef[];
}

const t = (name: string, label: string): FieldDef => ({ name, label, type: "text" });
const ta = (name: string, label: string): FieldDef => ({ name, label, type: "textarea" });
const img = (name: string, label: string): FieldDef => ({ name, label, type: "image" });
const list = (name: string, label: string, itemLabel: string, fields: FieldDef[]): FieldDef => ({
  name,
  label,
  type: "list",
  itemLabel,
  fields,
});

const sl = (name: string, label: string, itemLabel = "Item"): FieldDef => ({
  name,
  label,
  type: "stringlist",
  itemLabel,
});

export const BLOCKS: BlockDef[] = [
  {
    key: "af_timer",
    label: "Timer do topo",
    fields: [
      t("label", "Texto acima do relógio"),
      { name: "deadline", label: "Tempo da oferta", type: "deadline" },
    ],
  },
  {
    key: "af_hero",
    label: "Topo da página",
    fields: [
      ta("headline", "Título (use *asteriscos* para destacar)"),
      ta("subheadline", "Subtítulo"),
      t("pill", "Faixa abaixo do subtítulo"),
      img("image_url", "Imagem principal"),
      t("cta_label", "Texto do botão (leva até a oferta)"),
      sl("highlights", "Destaques abaixo do botão", "Destaque"),
    ],
  },
  {
    key: "af_depoimentos",
    label: "Depoimentos (oculto)",
    fields: [ta("title", "Título"), list("slides", "Prints de depoimentos reais", "Depoimento", [img("image_url", "Print")])],
  },
  {
    key: "af_problema",
    label: "O problema",
    fields: [ta("title", "Título"), sl("items", "Situações", "Situação"), ta("closing", "Texto final")],
  },
  {
    key: "af_solucao",
    label: "O material (carrossel de páginas)",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("pages", "Páginas", "Página", [img("image_url", "Imagem"), t("title", "Legenda"), t("text", "Detalhe")]),
      sl("chips", "Etiquetas", "Etiqueta"),
    ],
  },
  {
    key: "af_expert",
    label: "Expert na cozinha",
    fields: [img("image_url", "Foto"), ta("title", "Título"), ta("text", "Texto")],
  },
  {
    key: "af_receitas",
    label: "Receitas em destaque",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("groups", "Grupos", "Grupo", [
        t("title", "Nome do grupo"),
        list("items", "Receitas", "Receita", [
          img("image_url", "Foto"),
          t("title", "Nome"),
          t("time", "Tempo"),
          t("ingredients", "Ingredientes"),
        ]),
      ]),
      ta("closing_title", "Título final"),
      ta("closing", "Texto final"),
      t("cta_label", "Texto do botão (leva até a oferta)"),
    ],
  },
  {
    key: "af_beneficios",
    label: "Benefícios",
    fields: [
      ta("title", "Título"),
      list("items", "Benefícios", "Benefício", [
        t("icon", "Ícone (dinheiro, relogio, ponto)"),
        t("title", "Título"),
        ta("text", "Texto"),
      ]),
    ],
  },
  {
    key: "af_bonus",
    label: "Bônus",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("items", "Bônus", "Bônus", [
        img("image_url", "Capa"),
        t("title", "Título"),
        ta("text", "Descrição"),
        t("old_price", "Preço separado, riscado (ex.: R$ 27; vazio não mostra)"),
      ]),
      t("old_price_label", "Texto antes do preço riscado de todos os bônus (ex.: De)"),
      t("tag", "Selo de cada bônus"),
      t("cta_label", "Texto do botão (leva até a oferta)"),
    ],
  },
  {
    key: "af_instagram",
    label: "Instagram e comentários (oculto)",
    fields: [
      ta("title", "Título"),
      img("image_url", "Foto do perfil"),
      t("handle", "Usuário do Instagram (sem @)"),
      t("name", "Nome"),
      t("stats", "Números do perfil (ex.: 1.200 seguidores)"),
      ta("bio", "Bio"),
      ta("text", "Texto"),
      list("slides", "Prints de comentários reais", "Comentário", [img("image_url", "Print")]),
    ],
  },
  {
    key: "af_oferta",
    label: "Oferta (preço e checkout)",
    fields: [
      img("image_url", "Imagem"),
      t("title", "Nome do produto"),
      sl("items", "O que está incluído"),
      t("price_label", "Texto antes do preço"),
      t("price", "Preço (ex.: R$ 19,90)"),
      t("after_label", "Texto ao lado desse preço, no primeiro item da lista"),
      t("after_price", "Preço depois que o timer acabar (a página troca sozinha)"),
      t("after_price_label", "Texto antes do preço, depois da oferta"),
      t("after_url", "Checkout do preço depois da oferta (vazio usa o mesmo)"),
      t("price_note", "Detalhe do preço"),
      t("button_text", "Texto do botão"),
      t("button_url", "Link do botão (checkout)"),
      t("note", "Informação abaixo do cartão"),
    ],
  },
  {
    key: "af_garantia",
    label: "Garantia",
    fields: [ta("title", "Título"), ta("text", "Texto"), sl("items", "Etiquetas", "Etiqueta")],
  },
  {
    key: "af_faq",
    label: "Perguntas frequentes",
    fields: [
      ta("title", "Título"),
      list("items", "Perguntas", "Pergunta", [t("question", "Pergunta"), ta("answer", "Resposta")]),
      t("cta_label", "Texto do botão (leva até a oferta)"),
    ],
  },
  { key: "af_rodape", label: "Rodapé", fields: [ta("text", "Texto")] },
];

/** Seções que nascem ocultas: só aparecem quando forem ligadas em "Ordem e Visibilidade". */
export const HIDDEN_BY_DEFAULT = ["af_depoimentos", "af_instagram"];

export const BLOCK_KEYS = BLOCKS.map((b) => b.key);

export function getBlockDef(key: string): BlockDef | undefined {
  return BLOCKS.find((b) => b.key === key);
}

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export type BlockContent = Record<string, Json>;

export const DEFAULT_CONTENT: Record<string, BlockContent> = AIRFRYER_CONTENT;

export const CUSTOM_SCRIPTS_KEY = "custom_scripts";

export const THEME_KEY = "af_theme";
export const EDITABLE_KEYS = [...BLOCK_KEYS, CUSTOM_SCRIPTS_KEY, THEME_KEY];

export function emptyItem(fields: FieldDef[]): Record<string, Json> {
  const item: Record<string, Json> = {};
  for (const f of fields) {
    item[f.name] = f.type === "list" || f.type === "stringlist" ? [] : "";
  }
  return item;
}
