import { CROCHET_CONTENT } from "@/lib/crochet-content";

export type FieldType = "text" | "textarea" | "image" | "list" | "stringlist";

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
    key: "hero",
    label: "Primeira dobra",
    fields: [
      t("logo_text", "Logo (texto)"),
      ta("headline", "Headline (use *asteriscos* para destacar)"),
      ta("subheadline", "Subheadline"),
      sl("highlights", "Destaques curtos", "Destaque"),
      img("image_url", "Imagem principal"),
      t("cta_label", "Texto do botão"),
      t("cta_note", "Informação abaixo do botão"),
    ],
  },
  {
    key: "modelos",
    label: "Modelos da coleção",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("cards", "Modelos", "Modelo", [
        img("image_url", "Imagem"),
        t("title", "Nome do modelo"),
        t("text", "Detalhe"),
      ]),
      ta("note", "Observação"),
    ],
  },
  {
    key: "para_quem",
    label: "Identificação (o problema)",
    fields: [
      ta("title", "Título"),
      sl("questions", "Perguntas de identificação", "Pergunta"),
      ta("closing", "Texto de fechamento"),
    ],
  },
  {
    key: "solucao",
    label: "Apresentação da solução",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      img("image_url", "Mockup do material"),
      t("image_caption", "Legenda da imagem"),
      sl("benefits", "Benefícios", "Benefício"),
    ],
  },
  {
    key: "quais_projetos",
    label: "Aprendizado e criação",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("cards", "Categorias", "Categoria", [
        img("image_url", "Imagem"),
        t("title", "Tema"),
        ta("text", "Descrição"),
      ]),
      ta("note", "Observação"),
    ],
  },
  {
    key: "por_dentro",
    label: "Por dentro do material",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("pages", "Páginas", "Página", [img("image_url", "Imagem"), t("title", "Legenda")]),
    ],
  },
  {
    key: "bonus",
    label: "Bônus de crochê",
    fields: [
      ta("title", "Título"),
      ta("subtitle", "Subtítulo"),
      list("items", "Materiais complementares", "Bônus", [
        t("tag", "Numeração"),
        t("icon", "Ícone (lista, livro, calculadora, iphone, radar, calendario, presente)"),
        img("image_url", "Imagem (opcional)"),
        t("title", "Título"),
        ta("text", "Descrição"),
      ]),
      ta("footer_text", "Texto final"),
      ta("footer_description", "Descrição final"),
      t("cta_label", "Texto do botão (checkout do plano completo)"),
    ],
  },
  {
    key: "o_que_muda",
    label: "Transformação (antes e depois)",
    fields: [
      ta("title", "Título"),
      t("before_title", "Título da coluna Antes"),
      sl("before", "Itens Antes"),
      t("after_title", "Título da coluna Depois"),
      sl("after", "Itens Depois"),
      ta("note", "Observação"),
    ],
  },
  {
    key: "planos",
    label: "Oferta (planos)",
    fields: [
      ta("title", "Título"),
      ta("subtitle", "Texto"),
      list("plans", "Planos", "Plano", [
        img("image_url", "Imagem do plano"),
        t("badge", "Selo (plano em destaque)"),
        t("name", "Nome do plano"),
        ta("description", "Descrição curta"),
        t("old_price", "Preço anterior (riscado, opcional)"),
        t("price", "Preço"),
        t("price_note", "Detalhe do preço"),
        t("access_title", "Título da lista de acesso"),
        sl("items", "Itens do plano"),
        t("bonus_title", "Título dos bônus exclusivos"),
        ta("offer_highlight", "Chamada de destaque da oferta"),
        t("button_text", "Texto do botão"),
        t("button_url", "URL do botão (checkout)"),
      ]),
    ],
  },
  {
    key: "faq",
    label: "Objeções (perguntas)",
    fields: [
      t("title", "Título"),
      list("items", "Perguntas", "Pergunta", [t("question", "Pergunta"), ta("answer", "Resposta")]),
    ],
  },
  {
    key: "garantia",
    label: "Garantia",
    fields: [
      t("badge_text", "Texto do selo"),
      img("badge_image_url", "Imagem do selo (opcional)"),
      t("title", "Título"),
      ta("text", "Texto"),
      sl("trust_items", "Informações de segurança", "Informação"),
      t("cta_label", "Texto do botão"),
    ],
  },
  {
    key: "sobre_criador",
    label: "Como funciona",
    fields: [ta("title", "Título"), list("items", "Respostas", "Resposta", [t("question", "Pergunta"), ta("answer", "Resposta")])],
  },
  {
    key: "fechamento",
    label: "Fechamento",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      t("cta_label", "Texto do botão (leva ao checkout do plano em destaque)"),
      t("note", "Informação abaixo do botão"),
    ],
  },
  {
    key: "footer",
    label: "Rodapé",
    fields: [ta("text", "Texto")],
  },
  {
    key: "resultados",
    label: "Resultados (oculto)",
    fields: [
      ta("title", "Título"),
      list("slides", "Slides do carrossel", "Slide", [
        img("image_url", "Foto do print"),
        list("messages", "Mensagens", "Mensagem", [t("text", "Texto"), t("time", "Hora")]),
      ]),
    ],
  },
  {
    key: "compre_agora",
    label: "Compre agora (oculto)",
    fields: [
      ta("title", "Título"),
      ta("text", "Texto"),
      list("steps", "Passos", "Passo", [t("text", "Texto")]),
      ta("warning", "Aviso"),
      list("images", "Imagens", "Imagem", [img("image_url", "Imagem")]),
      t("cta_label", "Texto do botão"),
    ],
  },
];

/** Blocks hidden from the page by default (can be turned on in "Ordem"). */
export const HIDDEN_BY_DEFAULT = ["resultados", "compre_agora"];

export const BLOCK_KEYS = BLOCKS.map((b) => b.key);

export const POPUP_KEY = "popup";

/** Conteúdo editável que não é uma seção da página (fora de "Ordem e Visibilidade"). */
export const EXTRA_BLOCKS: BlockDef[] = [
  {
    key: POPUP_KEY,
    label: "Pop-up (oferta ao clicar no Plano Básico)",
    fields: [
      t("badge", "Selo do topo"),
      ta("title", "Título"),
      ta("text", "Texto antes do preço"),
      t("price", "Preço (ex.: R$ 14,90)"),
      ta("description", "Texto depois do preço"),
      sl("items", "O que está incluído"),
      t("button_text", "Texto do botão ({preco} vira o preço acima)"),
      t("button_url", "Link do botão (checkout)"),
      ta("decline_text", "Texto para recusar ({preco_basico} vira o preço do Plano Básico)"),
    ],
  },
];

export function getBlockDef(key: string): BlockDef | undefined {
  return [...BLOCKS, ...EXTRA_BLOCKS].find((b) => b.key === key);
}

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export type BlockContent = Record<string, Json>;

export const DEFAULT_CONTENT: Record<string, BlockContent> = {
  ...CROCHET_CONTENT,
  notificacoes: {
    enabled: false,
    vagas_restantes: 0,
    items: [],
  },
};

export const NOTIFICACOES_KEY = "notificacoes";
export const CUSTOM_SCRIPTS_KEY = "custom_scripts";

export const THEME_KEY = "theme";
export const EDITABLE_KEYS = [...BLOCK_KEYS, POPUP_KEY, NOTIFICACOES_KEY, CUSTOM_SCRIPTS_KEY, THEME_KEY];

export interface NotificacaoItem {
  text: string;
  spawn_delay_seconds: number;
  duration_seconds: number;
}

export function emptyItem(fields: FieldDef[]): Record<string, Json> {
  const item: Record<string, Json> = {};
  for (const f of fields) {
    item[f.name] = f.type === "list" || f.type === "stringlist" ? [] : "";
  }
  return item;
}
