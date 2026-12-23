import { createPortal } from "react-dom";
import useEmblaCarousel from "embla-carousel-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gift,
  Info,
  Lightbulb,
  ListChecks,
  Lock,
  Mail,
  MessageCircleQuestion,
  Radar,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { POPUP_KEY, type BlockContent, type Json } from "@/lib/blocks";
import { CHECKOUT_LINKS } from "@/lib/checkout-links";
import { trackInitiateCheckout } from "@/lib/meta-pixel";
import { appendUtmToUrl } from "@/lib/utm";
import { T } from "@/components/site/editable";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function parsePrice(label: string): number | undefined {
  const match = label.replace(/\s/g, "").match(/(\d+(?:[.,]\d{1,2})?)/);
  if (!match) return undefined;
  const value = Number((match[1] ?? "").replace(",", "."));
  return Number.isNaN(value) ? undefined : value;
}

export function str(content: BlockContent | undefined, key: string): string {
  const v = content?.[key];
  return typeof v === "string" ? v : "";
}

export function arr(content: BlockContent | undefined, key: string): Record<string, Json>[] {
  const v = content?.[key];
  return Array.isArray(v) ? (v as Record<string, Json>[]) : [];
}

function list(content: Record<string, Json> | undefined, key: string): Json[] {
  const v = content?.[key];
  return Array.isArray(v) ? v : [];
}

function itemStr(item: Record<string, Json> | undefined, key: string): string {
  const v = item?.[key];
  return typeof v === "string" ? v : "";
}

function plainText(value: string): string {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/\*/g, "")
    .trim();
}

function scrollToPlanos() {
  document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
}

/** Sends the visitor to the plan checkout, keeping tracking + UTMs. */
function goToCheckout(plan: Record<string, Json>) {
  const price = itemStr(plan, "price") || itemStr(plan, "price_label");
  trackInitiateCheckout(plainText(itemStr(plan, "name")), parsePrice(price));
  const url = itemStr(plan, "button_url") || "#";
  if (url && url !== "#") window.location.href = appendUtmToUrl(url);
}

/* ------------------------------------------------------------------ */
/* Page context (lets one section read another, e.g. featured plan)    */
/* ------------------------------------------------------------------ */

const PageBlocksCtx = createContext<Record<string, BlockContent | undefined>>({});

export function PageFrame({
  blocks,
  children,
}: {
  blocks: Record<string, BlockContent | undefined>;
  children: ReactNode;
}) {
  return (
    <PageBlocksCtx.Provider value={blocks}>
      <div className="ve-page">{children}</div>
    </PageBlocksCtx.Provider>
  );
}

function useFeaturedPlan(): Record<string, Json> | undefined {
  const blocks = useContext(PageBlocksCtx);
  const plans = arr(blocks["planos"], "plans");
  return plans.find((p) => itemStr(p, "badge").trim()) ?? plans[0];
}

/** The plan without a badge — the basic option (R$ 12,90). */
function useBasicPlan(): Record<string, Json> | undefined {
  const blocks = useContext(PageBlocksCtx);
  const plans = arr(blocks["planos"], "plans");
  return plans.find((p) => !itemStr(p, "badge").trim());
}

/* ------------------------------------------------------------------ */
/* Special-offer popup trigger: only the basic-plan button opens it     */
/* ------------------------------------------------------------------ */

const EXIT_OFFER_EVENT = "ve:open-exit-offer";

function openExitOffer() {
  window.dispatchEvent(new CustomEvent(EXIT_OFFER_EVENT));
}

/** Turns on the scroll-in animations for `.ve-reveal` elements. */
export function RevealController() {
  useEffect(() => {
    const main = document.querySelector("main.vt-theme");
    if (!main) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    main.setAttribute("data-anim", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    main.querySelectorAll(".ve-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function CtaButton({
  label,
  onClick,
  variant = "primary",
  full = false,
}: {
  label: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  full?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      className={`vt-btn ${variant === "ghost" ? "ve-btn-ghost" : ""} inline-flex h-auto min-h-14 items-center justify-center gap-3 whitespace-normal px-6 py-4 text-center text-sm ${full ? "w-full" : "w-full @xl/page:w-auto"}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
    </Button>
  );
}

function Shell({
  children,
  id,
  tone = "base",
  className = "",
}: {
  children: ReactNode;
  id?: string;
  tone?: "base" | "alt";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative px-5 py-16 @2xl/page:py-24 ${tone === "alt" ? "bg-ve-bg-2" : "bg-ve-bg"} ${className}`}
    >
      <div className="relative mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

function Title({ c, k, className = "" }: { c: unknown; k: string; className?: string }) {
  return (
    <h2
      className={`ve-reveal mx-auto max-w-4xl text-center text-[1.65rem] font-extrabold uppercase leading-[1.12] tracking-tight text-ve-title @2xl/page:text-4xl @5xl/page:text-[2.75rem] ${className}`}
    >
      <T c={c} k={k} />
    </h2>
  );
}

const ICONS: Record<string, ComponentType<{ className?: string | undefined }>> = {
  lista: ListChecks,
  livro: BookOpen,
  calculadora: Calculator,
  iphone: Smartphone,
  celular: Smartphone,
  radar: Radar,
  calendario: CalendarDays,
  presente: Gift,
  escudo: ShieldCheck,
};

function KitIcon({ name, className }: { name: string; className?: string }) {
  const key = name.trim().toLowerCase();
  const Icon = ICONS[key];
  if (Icon) return <Icon className={className} />;
  if (key) return <span className="text-2xl leading-none">{name}</span>;
  return <Sparkles className={className} />;
}

function GlowBlobs() { return null; }

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

/** Versões menores da foto do topo para telas de celular; no computador usa a original. */
const HERO_RESPONSIVE = {
  srcSet: "/images/bolsas-hero-828.webp 828w, /images/bolsas-hero-1200.webp 1200w, /images/bolsas-hero.webp 1536w",
  sizes: "(max-width: 800px) 100vw, 1536px",
};

export function HeroSection({ content }: { content?: BlockContent | undefined }) {
  const image = str(content, "image_url");
  const highlights = list(content, "highlights");
  return (
    <section className="perfume-hero relative overflow-hidden bg-ve-bg">
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between border-b border-ve-border/50 px-5 py-6">
        <span className="text-xs font-semibold uppercase text-ve-blue-light">301 RECEITAS DE BOLSAS DE CROCHÊ</span>
        <span className="hidden items-center gap-2 text-xs text-ve-muted @xl/page:inline-flex"><Lock className="h-3 w-3" /> Material digital</span>
      </div>
      {image ? <img {...(image === "/images/bolsas-hero.webp" ? HERO_RESPONSIVE : {})} src={image} alt="Quatro bolsas de crochê prontas sobre uma mesa de madeira" width={1536} height={1024} fetchPriority="high" loading="eager" decoding="async" className="perfume-hero-photo" /> : null}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-10 @4xl/page:pb-20 @4xl/page:pt-20">
        <div className="perfume-hero-copy">
          <p className="mb-5 text-xs font-bold uppercase text-ve-blue-light">COLEÇÃO DIGITAL DE RECEITAS</p>
          <h1 className="perfume-hero-title ve-hero-title text-ve-title"><T c={content} k="headline" /></h1>
          <p className="perfume-hero-subtitle mt-6 text-ve-text"><T c={content} k="subheadline" /></p>
          <div className="mt-8"><CtaButton label={<T c={content} k="cta_label" />} onClick={scrollToPlanos} /></div>
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ve-muted"><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" /><T c={content} k="cta_note" /></p>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-ve-border/60 pt-5">
            {highlights.map((_, i) => <li key={i} className="flex items-center gap-2 text-xs text-ve-text"><Check className="h-3.5 w-3.5 text-ve-blue-light" /><T c={highlights} k={i} /></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Identificação (para_quem)                                        */
/* ------------------------------------------------------------------ */

export function ParaQuemSection({ content }: { content?: BlockContent | undefined }) {
  const questions = list(content, "questions");
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      <div className="mt-12 grid gap-4 @2xl/page:grid-cols-2">
        {questions.map((_, i) => (
          <div key={i} className="ve-card ve-reveal flex items-start gap-4 rounded-lg p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ve-blue/15 text-ve-blue-light">
              <MessageCircleQuestion className="h-5 w-5" aria-hidden />
            </span>
            <p className="pt-1 text-base font-semibold leading-relaxed text-ve-title">
              <T c={questions} k={i} />
            </p>
          </div>
        ))}
      </div>
      {str(content, "closing") ? (
        <div className="ve-reveal mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-lg border border-ve-blue/50 bg-ve-blue/10 p-6">
          <Lightbulb className="mt-0.5 h-6 w-6 shrink-0 text-ve-blue-light" aria-hidden />
          <p className="text-lg font-semibold leading-relaxed text-ve-title">
            <T c={content} k="closing" />
          </p>
        </div>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Solução                                                          */
/* ------------------------------------------------------------------ */

export function SolucaoSection({ content }: { content?: BlockContent | undefined }) {
  const image = str(content, "image_url");
  const benefits = list(content, "benefits");
  return (
    <Shell className="overflow-hidden">
      <div className="grid items-center gap-10 @4xl/page:grid-cols-2 @4xl/page:gap-14">
        <div className="@4xl/page:order-2">
          <h2 className="ve-reveal text-[1.65rem] font-extrabold uppercase leading-[1.12] tracking-tight text-ve-title @2xl/page:text-4xl">
            <T c={content} k="title" />
          </h2>
          <p className="ve-reveal mt-5 text-lg leading-relaxed text-ve-text">
            <T c={content} k="text" />
          </p>
          <ul className="mt-8 grid gap-3 @lg/page:grid-cols-2">
            {benefits.map((_, i) => (
              <li
                key={i}
                className="ve-card ve-reveal flex items-start gap-3 rounded-xl p-4 text-sm font-bold text-ve-title"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-ve-blue-light" aria-hidden />
                <T c={benefits} k={i} />
              </li>
            ))}
          </ul>
        </div>
        {image ? (
          <figure className="ve-reveal relative @4xl/page:order-1">
            
            <img
              src={image}
              alt="Mockup do 301 Receitas de Bolsas de Crochê"
              width={1408}
              height={1056}
              loading="lazy"
              className="relative w-full rounded-lg border border-ve-border object-cover shadow-2xl"
            />
            {str(content, "image_caption") ? (
              <figcaption className="relative mt-3 text-center text-xs text-ve-muted">
                <T c={content} k="image_caption" />
              </figcaption>
            ) : null}
          </figure>
        ) : null}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Categorias (quais_projetos)                                      */
/* ------------------------------------------------------------------ */

export function QuaisProjetosSection({ content }: { content?: BlockContent | undefined }) {
  const cards = arr(content, "cards");
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      {str(content, "text") ? (
        <p className="ve-reveal mx-auto mt-5 max-w-2xl text-center text-lg text-ve-text">
          <T c={content} k="text" />
        </p>
      ) : null}
      <div className={`mt-12 grid grid-cols-2 gap-3 @2xl/page:gap-5 ${cards.length === 4 ? "@4xl/page:grid-cols-4" : "@4xl/page:grid-cols-3"}`}>
        {cards.map((card, i) => {
          const image = itemStr(card, "image_url");
          return (
            <article key={i} className="ve-card ve-reveal group overflow-hidden rounded-lg">
              <div className="aspect-[4/3] overflow-hidden bg-ve-bg">
                {image ? (
                  <img
                    src={image}
                    alt={plainText(itemStr(card, "title"))}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-ve-blue-light">
                    <Sparkles className="h-10 w-10" aria-hidden />
                  </div>
                )}
              </div>
              <div className="p-4 @2xl/page:p-5">
                <h3 className="text-base font-extrabold text-ve-title @2xl/page:text-lg">
                  <T c={card} k="title" />
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ve-muted">
                  <T c={card} k="text" />
                </p>
              </div>
            </article>
          );
        })}
      </div>
      {str(content, "note") ? (
        <p className="ve-reveal mx-auto mt-8 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ve-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <T c={content} k="note" />
        </p>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Modelos da coleção e páginas do material                            */
/* ------------------------------------------------------------------ */

export function ModelosSection({ content }: { content?: BlockContent | undefined }) {
  return (
    <Shell>
      <Title c={content} k="title" />
      <p className="ve-reveal mx-auto mt-5 max-w-2xl text-center text-lg text-ve-text">
        <T c={content} k="text" />
      </p>
      <div className="mt-12 grid grid-cols-2 gap-3 @2xl/page:grid-cols-3 @2xl/page:gap-5 @4xl/page:grid-cols-5">
        {arr(content, "cards").map((card, i) => (
          <article key={i} className="ve-card ve-reveal overflow-hidden rounded-lg">
            <img
              src={itemStr(card, "image_url")}
              alt={plainText(itemStr(card, "title"))}
              loading="lazy"
              width={600}
              height={600}
              className="aspect-square w-full bg-ve-bg object-cover"
            />
            <div className="p-3 @2xl/page:p-4">
              <h3 className="text-sm font-extrabold leading-snug text-ve-title @2xl/page:text-base">
                <T c={card} k="title" />
              </h3>
              <p className="mt-1 text-xs text-ve-muted">
                <T c={card} k="text" />
              </p>
            </div>
          </article>
        ))}
      </div>
      {str(content, "note") ? (
        <p className="ve-reveal mx-auto mt-8 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ve-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <T c={content} k="note" />
        </p>
      ) : null}
    </Shell>
  );
}

export function PorDentroSection({ content }: { content?: BlockContent | undefined }) {
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      <p className="ve-reveal mx-auto mt-5 max-w-2xl text-center text-lg text-ve-text">
        <T c={content} k="text" />
      </p>
      <div className="mt-12 grid grid-cols-2 gap-3 @2xl/page:gap-5 @4xl/page:grid-cols-4">
        {arr(content, "pages").map((page, i) => (
          <figure key={i} className="ve-reveal">
            <button
              type="button"
              className="block w-full cursor-zoom-in"
              aria-label={`Ampliar: ${plainText(itemStr(page, "title"))}`}
              onClick={() => window.open(itemStr(page, "image_url"), "_blank", "noopener")}
            >
              <img
                src={itemStr(page, "image_url")}
                alt={`Página do material: ${plainText(itemStr(page, "title"))}`}
                loading="lazy"
                width={900}
                height={1260}
                className="h-auto w-full rounded-lg border border-ve-border shadow-xl"
              />
            </button>
            <figcaption className="mt-3 text-center text-xs font-semibold text-ve-text">
              <T c={page} k="title" />
            </figcaption>
          </figure>
        ))}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Kit completo (bonus)                                             */
/* ------------------------------------------------------------------ */

export function BonusSection({ content }: { content?: BlockContent | undefined }) {
  const items = arr(content, "items");
  return (
    <Shell id="bonus" className="overflow-hidden">
      <GlowBlobs />
      <Title c={content} k="title" className="relative" />
      {str(content, "subtitle") ? (
        <p className="ve-reveal relative mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-ve-text">
          <T c={content} k="subtitle" />
        </p>
      ) : null}
      <div className="relative mt-12 grid gap-5 @2xl/page:grid-cols-2 @2xl/page:gap-6">
        {items.map((item, i) => {
          const image = itemStr(item, "image_url");
          const tag = itemStr(item, "tag");
          const star = false;
          return (
            <article
              key={i}
              className={`${star ? "ve-offer" : "ve-card"} ve-reveal relative flex flex-col gap-5 rounded-lg p-5 @4xl/page:flex-row @4xl/page:items-start @4xl/page:p-6`}
            >
              {star ? (
                <span className="absolute -top-3 left-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-ve-blue px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-ve-button-text shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  Bônus em destaque
                </span>
              ) : null}
              <div
                className={`relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-lg border bg-ve-bg @4xl/page:w-[42%] ${star ? "border-ve-blue-light/70" : "border-ve-border"}`}
              >
                {image ? (
                  <img
                    src={image}
                    alt={plainText(itemStr(item, "title"))}
                    loading="lazy"
                    width={768}
                    height={960}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-ve-bg-2">
                    <KitIcon
                      name={itemStr(item, "icon")}
                      className="h-20 w-20 text-ve-button-text"
                    />
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  {tag ? (
                    <span className="rounded-full bg-ve-blue/15 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-ve-blue-light ring-1 ring-ve-blue/40">
                      <T c={item} k="tag" />
                    </span>
                  ) : null}
                </div>
                <h3
                  className={`mt-3 font-black uppercase leading-tight tracking-tight text-ve-title ${star ? "text-2xl @2xl/page:text-[1.7rem]" : "text-xl @2xl/page:text-2xl"}`}
                >
                  <T c={item} k="title" />
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-ve-text">
                  <T c={item} k="text" />
                </p>
              </div>
            </article>
          );
        })}
      </div>
      {str(content, "footer_text") || str(content, "cta_label") ? (
        <div className="ve-reveal relative mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 border-t border-ve-border pt-8 text-center @2xl/page:pt-10">
          {str(content, "footer_text") ? (
            <p className="text-lg font-extrabold uppercase leading-snug tracking-tight text-ve-title @2xl/page:text-xl">
              <T c={content} k="footer_text" />
            </p>
          ) : null}
          {str(content, "footer_description") ? (
            <p className="max-w-2xl text-base leading-relaxed text-ve-text">
              <T c={content} k="footer_description" />
            </p>
          ) : null}
          {str(content, "cta_label") ? (
            <CtaButton label={<T c={content} k="cta_label" />} onClick={scrollToPlanos} />
          ) : null}
        </div>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Transformação (o_que_muda)                                       */
/* ------------------------------------------------------------------ */

export function OQueMudaSection({ content }: { content?: BlockContent | undefined }) {
  const before = list(content, "before");
  const after = list(content, "after");
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      <div className="mt-12 grid items-stretch gap-5 @3xl/page:grid-cols-2">
        <div className="ve-reveal rounded-lg border border-ve-border bg-ve-bg/60 p-6 @2xl/page:p-8">
          <p className="text-sm font-extrabold uppercase tracking-widest text-ve-muted">
            <T c={content} k="before_title" />
          </p>
          <ul className="mt-5 space-y-3.5">
            {before.map((_, i) => (
              <li key={i} className="flex items-start gap-3 text-base text-ve-muted">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ve-border/80">
                  <X className="h-3.5 w-3.5" aria-hidden />
                </span>
                <T c={before} k={i} />
              </li>
            ))}
          </ul>
        </div>
        <div className="ve-offer ve-reveal rounded-lg p-6 @2xl/page:p-8">
          <p className="text-sm font-extrabold uppercase tracking-widest text-ve-blue-light">
            <T c={content} k="after_title" />
          </p>
          <ul className="mt-5 space-y-3.5">
            {after.map((_, i) => (
              <li key={i} className="flex items-start gap-3 text-base font-semibold text-ve-title">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ve-blue text-ve-button-text">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                <T c={after} k={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {str(content, "note") ? (
        <p className="ve-reveal mx-auto mt-8 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ve-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <T c={content} k="note" />
        </p>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Oferta (planos)                                                  */
/* ------------------------------------------------------------------ */

/** Preço cobrado antes, riscado, como comparação com o preço atual. */
function OldPrice({ plan }: { plan: Record<string, Json> }) {
  if (!itemStr(plan, "old_price")) return null;
  return (
    <span className="mt-1 block text-base font-semibold text-ve-muted">
      De <s><T c={plan} k="old_price" /></s> por
    </span>
  );
}

function PlanItems({ items, strong }: { items: Json[]; strong: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((_, i) => (
        <li
          key={i}
          className={`flex items-start gap-2.5 text-sm leading-relaxed ${strong ? "font-semibold text-ve-title" : "text-ve-text"}`}
        >
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${strong ? "text-ve-blue-light" : "text-ve-muted"}`}
            aria-hidden
          />
          <T c={items} k={i} />
        </li>
      ))}
    </ul>
  );
}

function FeaturedPlan({ plan }: { plan: Record<string, Json> }) {
  const image = itemStr(plan, "image_url");
  const items = list(plan, "items");
  const blocks = useContext(PageBlocksCtx);
  const bonuses = arr(blocks[itemStr(plan, "bonus_block_key")], "items");
  return (
    <div data-offer="complete" className="ve-offer ve-reveal rounded-lg p-5 pt-9 @2xl/page:p-9 @2xl/page:pt-11">
      {itemStr(plan, "badge") ? (
        <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ve-blue px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-ve-button-text shadow-lg">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          <T c={plan} k="badge" />
        </span>
      ) : null}
      <div className="grid gap-8 @4xl/page:grid-cols-[0.95fr_1.05fr] @4xl/page:gap-10">
        <div>
          <h3 className="text-2xl font-extrabold uppercase tracking-tight text-ve-title @2xl/page:text-3xl">
            <T c={plan} k="name" />
          </h3>
          {itemStr(plan, "description") ? (
            <p className="mt-2 text-base text-ve-text">
              <T c={plan} k="description" />
            </p>
          ) : null}
          {image ? (
            <img
              src={image}
              alt="Mockup dos materiais incluídos no plano completo"
              loading="lazy"
              className="mt-6 w-full rounded-lg border border-ve-border object-cover"
            />
          ) : null}
          <div className="mt-6 rounded-lg border border-ve-border bg-ve-bg/70 p-5 text-center">
            <OldPrice plan={plan} />
            <p className="ve-glow-text text-5xl font-extrabold tracking-tight @2xl/page:text-6xl">
              <T c={plan} k="price" />
            </p>
            <p className="mt-1 text-sm font-semibold text-ve-text">
              <T c={plan} k="price_note" />
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-widest text-ve-blue-light">
            <T c={plan} k="access_title" />
          </p>
          <div className="mt-4">
            <PlanItems items={items} strong />
          </div>
      {bonuses.length > 0 ? (
        <div className="mt-6 border-t border-ve-blue/40 pt-6">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-ve-blue-light">
            <T c={plan} k="bonus_title" />
          </h4>
          <ul className="mt-4 space-y-2.5">
            {bonuses.map((bonus, i) => (
              <li key={i} data-plan-bonus className="flex items-start gap-2.5 text-sm leading-relaxed">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ve-blue-light" aria-hidden />
                <div className="min-w-0">
                  <h5 className="text-sm font-semibold uppercase leading-relaxed text-ve-title"><T c={bonus} k="tag" /> — <T c={bonus} k="title" /></h5>
                  <p className="mt-1 text-xs leading-relaxed text-ve-text"><T c={bonus} k={itemStr(bonus, "plan_text") ? "plan_text" : "text"} /></p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base font-extrabold uppercase leading-snug text-ve-blue-light @2xl/page:text-lg"><T c={plan} k="offer_highlight" /></p>
        </div>
      ) : null}
        </div>
      </div>
          <div className="mx-auto mt-7 max-w-xl">
            <CtaButton
              label={<T c={plan} k="button_text" />}
              onClick={() => goToCheckout(plan)}
              full
            />
            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ve-muted">
              <ShieldCheck className="h-4 w-4" aria-hidden /> Pagamento pela Kiwify · Acesso por
              e-mail
            </p>
          </div>
    </div>
  );
}

function BasicPlan({ plan }: { plan: Record<string, Json> }) {
  const items = list(plan, "items");
  const image = itemStr(plan, "image_url");
  return (
    <div data-offer="basic" className="ve-card ve-reveal mx-auto max-w-3xl rounded-lg p-6 @2xl/page:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold uppercase text-ve-title">
            <T c={plan} k="name" />
          </h3>
          {itemStr(plan, "description") ? (
            <p className="mt-1 text-sm text-ve-muted">
              <T c={plan} k="description" />
            </p>
          ) : null}
        </div>
        <p className="@md/page:text-right">
          <OldPrice plan={plan} />
          <span className="block text-3xl font-extrabold text-ve-title">
            <T c={plan} k="price" />
          </span>
          <span className="text-xs text-ve-muted">
            <T c={plan} k="price_note" />
          </span>
        </p>
      </div>
      {image ? <img src={image} alt="Material incluído no Plano Básico: 301 Receitas de Bolsas de Crochê" loading="lazy" className="mx-auto mt-6 aspect-[4/5] w-full max-w-60 rounded-lg object-contain" /> : null}
      <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-ve-muted">
        <T c={plan} k="access_title" />
      </p>
      <div className="mt-3">
        <PlanItems items={items} strong={false} />
      </div>
      <div className="mt-6">
        <CtaButton
          label={<T c={plan} k="button_text" />}
          onClick={openExitOffer}
          variant="ghost"
          full
        />
      </div>
    </div>
  );
}

export function PlanosSection({ content }: { content?: BlockContent | undefined }) {
  const plans = arr(content, "plans");
  const featured = plans.filter((p) => itemStr(p, "badge").trim());
  const others = plans.filter((p) => !itemStr(p, "badge").trim());
  return (
    <Shell id="planos" className="overflow-hidden scroll-mt-4">
      <GlowBlobs />
      <Title c={content} k="title" className="relative" />
      {str(content, "subtitle") ? (
        <p className="ve-reveal relative mx-auto mt-5 max-w-2xl text-center text-lg text-ve-text">
          <T c={content} k="subtitle" />
        </p>
      ) : null}
      <div className="relative mt-14 space-y-10">
        {featured.map((plan) => (
          <FeaturedPlan key={plans.indexOf(plan)} plan={plan} />
        ))}
        {others.map((plan) => (
          <BasicPlan key={plans.indexOf(plan)} plan={plan} />
        ))}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Objeções (faq)                                                   */
/* ------------------------------------------------------------------ */

export function FaqSection({ content }: { content?: BlockContent | undefined }) {
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      <Accordion type="single" collapsible className="mx-auto mt-10 max-w-3xl space-y-3">
        {arr(content, "items").map((item, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="ve-card ve-reveal rounded-lg border px-5"
          >
            <AccordionTrigger className="py-5 text-left text-base font-bold text-ve-title hover:no-underline [&>svg]:text-ve-blue-light">
              <T c={item} k="question" />
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-ve-text">
              <T c={item} k="answer" />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Garantia                                                         */
/* ------------------------------------------------------------------ */

export function GarantiaSection({ content }: { content?: BlockContent | undefined }) {
  const badge = str(content, "badge_image_url");
  const trust = list(content, "trust_items");
  const trustIcons = [Lock, Mail, ShieldCheck];
  return (
    <Shell>
      <div className="ve-reveal mx-auto max-w-3xl text-center">
        {badge ? (
          <img
            src={badge}
            alt={plainText(str(content, "badge_text"))}
            className="mx-auto h-28 w-28 object-contain"
          />
        ) : (
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border-2 border-ve-blue bg-ve-blue/10 shadow-[0_0_40px_-8px_var(--ve-blue)]">
            <ShieldCheck className="h-12 w-12 text-ve-blue-light" aria-hidden />
          </div>
        )}
        <p className="mt-5 text-sm font-extrabold uppercase tracking-widest text-ve-blue-light">
          <T c={content} k="badge_text" />
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-ve-title @2xl/page:text-3xl">
          <T c={content} k="title" />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ve-text">
          <T c={content} k="text" />
        </p>
        {trust.length > 0 ? (
          <ul className="mt-7 grid gap-2.5 text-left @xl/page:grid-cols-3">
            {trust.map((_, i) => {
              const Icon = trustIcons[i % trustIcons.length] ?? ShieldCheck;
              return (
                <li
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl border border-ve-border bg-ve-bg/60 px-3.5 py-3 text-sm font-semibold text-ve-title"
                >
                  <Icon className="h-4 w-4 shrink-0 text-ve-blue-light" aria-hidden />
                  <T c={trust} k={i} />
                </li>
              );
            })}
          </ul>
        ) : null}
        {str(content, "cta_label") ? (
          <div className="mt-8">
            <CtaButton label={<T c={content} k="cta_label" />} onClick={scrollToPlanos} />
          </div>
        ) : null}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Sobre o criador                                                 */
/* ------------------------------------------------------------------ */

export function SobreCriadorSection({ content }: { content?: BlockContent | undefined }) {
  return <Shell tone="alt">
    <Title c={content} k="title" />
    <div className="mt-10 grid gap-7 @3xl/page:grid-cols-3">
      {arr(content, "items").map((item, i) => <div key={i} className="ve-reveal border-t border-ve-border pt-6">
        <p className="mb-4 text-sm text-ve-blue-light">0{i + 1}</p>
        <h3 className="text-lg font-semibold text-ve-title"><T c={item} k="question" /></h3>
        <p className="mt-3 text-sm leading-relaxed text-ve-text"><T c={item} k="answer" /></p>
      </div>)}
    </div>
  </Shell>;
}

/* ------------------------------------------------------------------ */
/* 11. Fechamento                                                      */
/* ------------------------------------------------------------------ */

export function FechamentoSection({ content }: { content?: BlockContent | undefined }) {
  const plan = useFeaturedPlan();
  const items = list(plan, "items").slice(0, 5);
  return (
    <Shell className="overflow-hidden">
      <GlowBlobs />
      <Title c={content} k="title" className="relative" />
      <p className="ve-reveal relative mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-ve-text">
        <T c={content} k="text" />
      </p>
      {plan ? (
        <div
          data-ve-closing
          className="ve-offer ve-reveal mx-auto mt-12 max-w-xl rounded-lg p-6 text-center @2xl/page:p-8"
        >
          <p className="text-xs font-extrabold uppercase tracking-widest text-ve-blue-light">
            <T c={plan} k="name" />
          </p>
          <OldPrice plan={plan} />
          <p className="ve-glow-text mt-2 text-5xl font-extrabold tracking-tight">
            <T c={plan} k="price" />
          </p>
          <p className="mt-1 text-sm font-semibold text-ve-text">
            <T c={plan} k="price_note" />
          </p>
          {items.length > 0 ? (
            <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left">
              {items.map((_, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm font-semibold text-ve-title"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ve-blue-light" aria-hidden />
                  <T c={list(plan, "items")} k={i} />
                </li>
              ))}
              <li className="pl-6 text-sm text-ve-muted">Consulte a oferta completa acima</li>
            </ul>
          ) : null}
          <div className="mt-7">
            <CtaButton
              label={<T c={content} k="cta_label" />}
              onClick={() => goToCheckout(plan)}
              full
            />
          </div>
          {str(content, "note") ? (
            <p className="mt-3 text-xs text-ve-muted">
              <T c={content} k="note" />
            </p>
          ) : null}
        </div>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Rodapé                                                          */
/* ------------------------------------------------------------------ */

export function FooterSection({ content }: { content?: BlockContent | undefined }) {
  return (
    <footer className="border-t border-ve-border bg-ve-footer px-5 pb-10 pt-10">
      <p className="mx-auto max-w-3xl text-center text-[11px] leading-relaxed text-ve-muted">
        <T c={content} k="text" />
      </p>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Hidden by default: Resultados, Compre agora                         */
/* ------------------------------------------------------------------ */

const TESTIMONIAL_INTERVAL_MS = 2000;
/** Espera depois que a pessoa usa as setas, as bolinhas ou arrasta. */
const TESTIMONIAL_HOLD_MS = 6000;

export function ResultadosSection({ content }: { content?: BlockContent | undefined }) {
  // Slides ainda sem foto nem texto não aparecem; sem nenhum pronto, a seção some.
  const slides = arr(content, "slides").filter(
    (s) => itemStr(s, "image_url") || (Array.isArray(s["messages"]) && s["messages"].length > 0),
  );
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, align: "center", duration: 45 });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [held, setHeld] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hold = useCallback(() => {
    clearTimeout(holdTimer.current);
    setHeld(true);
    holdTimer.current = setTimeout(() => setHeld(false), TESTIMONIAL_HOLD_MS);
  }, []);
  useEffect(() => () => clearTimeout(holdTimer.current), []);
  const paused = hovered || held;

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setActive(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect).on("pointerDown", hold);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect).off("pointerDown", hold);
    };
  }, [embla, hold]);

  // Passa sozinho; para com o mouse em cima e espera um pouco depois que a pessoa mexe.
  useEffect(() => {
    if (!embla || paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => embla.scrollNext(), TESTIMONIAL_INTERVAL_MS);
    return () => clearTimeout(id);
  }, [embla, paused, active, slides.length]);

  if (!slides.length) return null;
  const arrow =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ve-blue text-ve-button-text shadow-lg transition hover:brightness-110";
  return (
    <Shell tone="alt" className="overflow-hidden">
      <Title c={content} k="title" />
      <div
        className="relative mx-auto mt-10 max-w-4xl"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Depoimentos"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div ref={viewportRef} className="overflow-hidden">
          <div className="flex touch-pan-y items-center">
            {slides.map((slide, i) => {
              const messages = Array.isArray(slide["messages"])
                ? (slide["messages"] as Record<string, Json>[])
                : [];
              return (
                <div
                  key={i}
                  className={`min-w-0 shrink-0 grow-0 basis-[68%] px-2 transition-opacity duration-500 @2xl/page:basis-1/3 @2xl/page:px-3 ${i === active ? "opacity-100" : "opacity-60"}`}
                >
                  {itemStr(slide, "image_url") ? (
                    <img
                      src={itemStr(slide, "image_url")}
                      alt={`Depoimento ${i + 1}`}
                      loading="lazy"
                      draggable={false}
                      className="mx-auto h-[360px] w-full rounded-xl object-contain"
                    />
                  ) : null}
                  {messages.length ? (
                    <div className="mt-3 space-y-2">
                      {messages.map((m, mi) => (
                        <div key={mi} className="rounded-xl bg-ve-bg px-3 py-2 text-sm text-ve-text">
                          <p>
                            <T c={m} k="text" />
                          </p>
                          <p className="mt-1 text-right text-[11px] text-ve-muted">
                            <T c={m} k="time" />
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
        {slides.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Depoimento anterior"
              onClick={() => {
                hold();
                embla?.scrollPrev();
              }}
              className={`${arrow} left-0`}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Próximo depoimento"
              onClick={() => {
                hold();
                embla?.scrollNext();
              }}
              className={`${arrow} right-0`}
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </>
        ) : null}
      </div>
      {slides.length > 1 ? (
        <div className="mt-6 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ver depoimento ${i + 1}`}
              aria-current={i === active}
              onClick={() => {
                hold();
                embla?.scrollTo(i);
              }}
              className={`h-2.5 rounded-full transition-all ${i === active ? "w-6 bg-ve-blue" : "w-2.5 bg-ve-border"}`}
            />
          ))}
        </div>
      ) : null}
    </Shell>
  );
}

export function CompreAgoraSection({ content }: { content?: BlockContent | undefined }) {
  return (
    <Shell tone="alt">
      <Title c={content} k="title" />
      <p className="mx-auto mt-4 max-w-2xl text-center text-ve-text">
        <T c={content} k="text" />
      </p>
      <ol className="mx-auto mt-8 max-w-2xl space-y-3">
        {arr(content, "steps").map((step, i) => (
          <li key={i} className="ve-card flex items-start gap-3 rounded-xl px-4 py-3 text-ve-title">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ve-blue text-sm font-bold text-ve-button-text">
              {i + 1}
            </span>
            <span className="font-medium">
              <T c={step} k="text" />
            </span>
          </li>
        ))}
      </ol>
      {str(content, "warning") ? (
        <p className="mx-auto mt-5 max-w-2xl rounded-xl border border-ve-blue/40 bg-ve-blue/10 px-4 py-3 text-sm font-semibold text-ve-title">
          <T c={content} k="warning" />
        </p>
      ) : null}
      <div className="mx-auto mt-5 grid max-w-2xl gap-3">
        {arr(content, "images").map((img, i) => {
          const url = itemStr(img, "image_url");
          return url ? (
            <img key={i} src={url} alt="" loading="lazy" className="w-full rounded-xl" />
          ) : null;
        })}
      </div>
      {str(content, "cta_label") ? (
        <div className="mt-6 text-center">
          <CtaButton label={<T c={content} k="cta_label" />} onClick={scrollToPlanos} />
        </div>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile sticky buy bar                                               */
/* ------------------------------------------------------------------ */

export function MobileStickyCta({ blocks }: { blocks: Record<string, BlockContent | undefined> }) {
  const plans = arr(blocks["planos"], "plans");
  const plan = plans.find((p) => itemStr(p, "badge").trim()) ?? plans[0];
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = ["planos"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const closing = document.querySelector<HTMLElement>("[data-ve-closing]");
    if (closing) targets.push(closing);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      update();
    });
    targets.forEach((t) => io.observe(t));
    function update() {
      setShow(window.scrollY > 700 && visible.size === 0);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  if (!plan) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ve-border bg-ve-bg/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-ve-muted">
            {plainText(itemStr(plan, "name"))}
          </p>
          <p className="text-lg font-extrabold leading-tight text-ve-title">
            {plainText(itemStr(plan, "price"))}
          </p>
        </div>
        <button
          type="button"
          tabIndex={show ? 0 : -1}
          onClick={scrollToPlanos}
          className="vt-btn rounded-xl px-5 py-3 text-sm font-extrabold uppercase"
        >
          Ver oferta
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export const SECTION_COMPONENTS: Record<
  string,
  ComponentType<{ content?: BlockContent | undefined }>
> = {
  hero: HeroSection,
  para_quem: ParaQuemSection,
  solucao: SolucaoSection,
  modelos: ModelosSection,
  por_dentro: PorDentroSection,
  quais_projetos: QuaisProjetosSection,
  bonus: BonusSection,
  o_que_muda: OQueMudaSection,
  planos: PlanosSection,
  faq: FaqSection,
  garantia: GarantiaSection,
  sobre_criador: SobreCriadorSection,
  fechamento: FechamentoSection,
  footer: FooterSection,
  resultados: ResultadosSection,
  compre_agora: CompreAgoraSection,
};

/* ------------------------------------------------------------------ */
/* Exit-intent special offer popup (once per session)                  */
/* ------------------------------------------------------------------ */

/** "R$ 1.014,90" → 1014.9 (0 quando não há número). */
function priceToNumber(price: string): number {
  const n = Number(price.replace(/[^\d,]/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const basic = useBasicPlan();
  const popup = useContext(PageBlocksCtx)[POPUP_KEY];
  const price = str(popup, "price");
  const fill = (text: string) =>
    text.replace(/\{preco\}/g, price).replace(/\{preco_basico\}/g, basic ? itemStr(basic, "price") : "");
  const savedUrl = str(popup, "button_url").trim();
  const checkoutUrl = /^https:\/\//i.test(savedUrl) ? savedUrl : CHECKOUT_LINKS.popup;

  // Opens only when the visitor clicks the basic-plan (R$ 12,90) button.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(EXIT_OFFER_EVENT, onOpen);
    return () => window.removeEventListener(EXIT_OFFER_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div className="vt-theme" style={{ display: "contents" }}>
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 animate-in fade-in duration-300"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-offer-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border-2 border-ve-blue bg-ve-accent p-6 text-center shadow-2xl animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 sm:p-8"
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 rounded-full p-1.5 text-ve-bg/70 transition hover:bg-ve-bg/10 hover:text-ve-bg"
        >
          <X className="h-5 w-5" />
        </button>
        <span className="inline-block rounded-full bg-ve-blue px-4 py-1 text-[11px] font-extrabold tracking-wider text-ve-button-text">
          {str(popup, "badge")}
        </span>
        <h2 id="exit-offer-title" className="ve-heading mt-4 text-2xl font-bold leading-tight text-ve-bg sm:text-3xl">
          {str(popup, "title")}
        </h2>
        <p className="mt-3 text-sm text-ve-bg/80">
          {fill(str(popup, "text"))}
        </p>
        <p className="mt-2 text-4xl font-extrabold text-ve-blue sm:text-5xl">{price}</p>
        <p className="mt-3 text-sm text-ve-bg/80">
          {fill(str(popup, "description"))}
        </p>
        <ul className="mt-5 space-y-2 rounded-xl bg-white/60 p-4 text-left">
          {list(popup, "items").map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm font-semibold text-ve-bg">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-ve-blue" aria-hidden />
              <span className="min-w-0">{typeof item === "string" ? fill(item) : null}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            trackInitiateCheckout("Plano Completo (pop-up)", priceToNumber(price));
            window.location.href = appendUtmToUrl(checkoutUrl);
          }}
          className="mt-6 w-full rounded-xl bg-ve-bg px-5 py-4 text-sm font-extrabold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-ve-bg-2 hover:shadow-xl sm:text-base"
        >
          {fill(str(popup, "button_text"))}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            if (basic) goToCheckout(basic);
          }}
          className="mt-4 text-xs text-ve-bg/70 underline underline-offset-2 transition hover:text-ve-bg"
        >
          {fill(str(popup, "decline_text"))}
        </button>
      </div>
    </div>
    </div>,
    document.body,
  );
}
