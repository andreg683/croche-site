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
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  AtSign,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  ListChecks,
  ShieldCheck,
  Timer,
  Wallet,
  X,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { BlockContent, Json } from "@/lib/blocks";
import { formatCountdown, parseDeadline } from "@/lib/deadline";
import { trackInitiateCheckout } from "@/lib/meta-pixel";
import { appendUtmToUrl } from "@/lib/utm";
import { T } from "@/components/site/editable";

type Item = Record<string, Json>;
type SectionProps = { content?: BlockContent | undefined };

/* ---------- Leitura do conteúdo ---------- */

function str(c: Item | undefined, key: string): string {
  const v = c?.[key];
  return typeof v === "string" ? v : "";
}

function items(c: Item | undefined, key: string): Item[] {
  const v = c?.[key];
  return Array.isArray(v) ? (v as Item[]) : [];
}

function texts(c: Item | undefined, key: string): Json[] {
  const v = c?.[key];
  return Array.isArray(v) ? v : [];
}

function plain(value: string): string {
  return value.replace(/<[^>]*>/g, "").replace(/\*/g, "").trim();
}

function parsePrice(label: string): number | undefined {
  const n = Number(plain(label).replace(/[^\d,]/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

/* ---------- Contexto e animação de entrada ---------- */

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

/** Liga a animação de entrada dos elementos `.ve-reveal`. */
export function RevealController() {
  useEffect(() => {
    const main = document.querySelector("main.vt-theme");
    if (!main) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    main.setAttribute("data-anim", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    main.querySelectorAll(".ve-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- Peças ---------- */

function Section({
  children,
  tone = "claro",
  id,
  className = "",
}: {
  children: ReactNode;
  tone?: "claro" | "forte";
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-14 px-5 py-14 @2xl/page:py-20 ${tone === "forte" ? "af-forte" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

function Title({ c, k = "title" }: { c: unknown; k?: string }) {
  return (
    <h2 className="ve-reveal mx-auto max-w-3xl text-center text-[1.75rem] leading-[1.18] text-ve-title @2xl/page:text-[2.5rem]">
      <T c={c} k={k} />
    </h2>
  );
}

function Lead({ c, k = "text" }: { c: unknown; k?: string }) {
  return (
    <p className="ve-reveal mx-auto mt-4 max-w-2xl text-center text-[1.05rem] leading-relaxed text-ve-text">
      <T c={c} k={k} />
    </p>
  );
}

function scrollToOffer() {
  document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
}

function Cta({
  c,
  k = "cta_label",
  onClick = scrollToOffer,
  disabled = false,
}: {
  c: unknown;
  k?: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="vt-btn">
      <span>
        <T c={c} k={k} />
      </span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
    </button>
  );
}

/* ---------- Timer do topo ---------- */

function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Contagem para uma data fixa, igual para todo mundo. Some quando o prazo acaba. */
export function OfferTimer({ content }: SectionProps) {
  const now = useNow();
  const end = parseDeadline(str(content, "deadline"));
  if (end === null || (now !== null && now >= end)) return null;
  const left = now === null ? null : Math.floor((end - now) / 1000);
  return (
    <div className="sticky top-0 z-40 flex justify-center border-b border-ve-border bg-ve-bg px-4 py-2 shadow-sm">
      {/* O ícone fica fora do bloco para o texto e os números ficarem no centro exato da tela. */}
      <div className="relative text-center">
        <span className="absolute right-full top-1/2 mr-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-ve-blue text-white">
          <Clock className="h-[18px] w-[18px]" aria-hidden />
        </span>
        <p className="text-[10px] font-black uppercase leading-none tracking-wider text-ve-blue">
          <T c={content} k="label" />
        </p>
        <p
          className="af-relogio mt-1.5 text-ve-title"
          role="timer"
          aria-label={left === null ? undefined : `Faltam ${Math.floor(left / 3600)} horas e ${Math.floor((left % 3600) / 60)} minutos`}
        >
          {left === null ? "-- : -- : --" : formatCountdown(left)}
        </p>
      </div>
    </div>
  );
}

/* ---------- 1. Topo ---------- */

function HeroSection({ content }: SectionProps) {
  const image = str(content, "image_url");
  return (
    <section className="af-forte af-topo relative overflow-hidden px-5 pb-12 pt-10 text-center @2xl/page:pt-14">
      <div className="af-pratos" aria-hidden />
      <div className="relative mx-auto max-w-4xl">
        <h1 className="mx-auto max-w-3xl text-[2rem] leading-[1.14] text-ve-title @2xl/page:text-[3.1rem]">
          <T c={content} k="headline" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[1.08rem] leading-relaxed text-ve-text @2xl/page:text-xl">
          <T c={content} k="subheadline" />
        </p>
        <p className="mx-auto mt-5 inline-block rounded-full border border-white/25 bg-black/20 px-5 py-2 text-sm font-bold text-ve-title">
          <T c={content} k="pill" />
        </p>
        {image ? (
          <img
            src={image}
            {...(image === "/images/af/topo.webp"
              ? { srcSet: "/images/af/topo-760.webp 760w, /images/af/topo.webp 1300w", sizes: "(max-width: 800px) 100vw, 860px" }
              : {})}
            alt="Tudo na Air Fryer e os cinco bônus"
            width={1300}
            height={900}
            fetchPriority="high"
            className="mx-auto mt-6 h-auto w-full max-w-[860px]"
          />
        ) : null}
        <div className="mt-6 flex justify-center">
          <Cta c={content} />
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-bold text-ve-title">
          {texts(content, "highlights").map((_, i) => (
            <li key={i} className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-ve-accent" aria-hidden />
              <T c={content?.["highlights"]} k={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 2. Depoimentos (oculto até ter depoimentos reais) ---------- */

const SLIDE_INTERVAL_MS = 4000;
const SLIDE_HOLD_MS = 6000;

function DepoimentosSection({ content }: SectionProps) {
  const slides = items(content, "slides").filter((s) => str(s, "image_url"));
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, align: "center", duration: 45 });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [held, setHeld] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hold = useCallback(() => {
    clearTimeout(holdTimer.current);
    setHeld(true);
    holdTimer.current = setTimeout(() => setHeld(false), SLIDE_HOLD_MS);
  }, []);
  useEffect(() => () => clearTimeout(holdTimer.current), []);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setActive(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect).on("pointerDown", hold);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect).off("pointerDown", hold);
    };
  }, [embla, hold]);

  useEffect(() => {
    if (!embla || hovered || held || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => embla.scrollNext(), SLIDE_INTERVAL_MS);
    return () => clearTimeout(id);
  }, [embla, hovered, held, active, slides.length]);

  if (!slides.length) return null;
  const go = (move: () => void) => () => {
    hold();
    move();
  };
  const arrow =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ve-title shadow-lg";
  return (
    <Section>
      <Title c={content} />
      <div
        className="relative mx-auto mt-8 max-w-md"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Depoimentos"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div ref={viewportRef} className="overflow-hidden rounded-2xl">
          <div className="flex touch-pan-y items-center">
            {slides.map((slide, i) => (
              <div key={i} className="min-w-0 shrink-0 grow-0 basis-full px-2">
                <img
                  src={str(slide, "image_url")}
                  alt={`Depoimento ${i + 1}`}
                  loading="lazy"
                  draggable={false}
                  className="mx-auto max-h-[480px] w-full rounded-2xl object-contain"
                />
              </div>
            ))}
          </div>
        </div>
        {slides.length > 1 ? (
          <>
            <button type="button" aria-label="Depoimento anterior" className={`${arrow} left-2`} onClick={go(() => embla?.scrollPrev())}>
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <button type="button" aria-label="Próximo depoimento" className={`${arrow} right-2`} onClick={go(() => embla?.scrollNext())}>
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </>
        ) : null}
      </div>
    </Section>
  );
}

/* ---------- 3. Problema ---------- */

function ProblemaSection({ content }: SectionProps) {
  return (
    <Section tone="forte">
      <Title c={content} />
      <ul className="ve-reveal mx-auto mt-8 max-w-xl space-y-3">
        {texts(content, "items").map((_, i) => (
          <li key={i} className="flex items-start gap-3 rounded-2xl bg-black/15 px-5 py-4 font-bold text-ve-title">
            <X className="mt-0.5 h-5 w-5 shrink-0 text-ve-accent" strokeWidth={3} aria-hidden />
            <span>
              <T c={content?.["items"]} k={i} />
            </span>
          </li>
        ))}
      </ul>
      <p className="ve-reveal mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-ve-text">
        <T c={content} k="closing" />
      </p>
    </Section>
  );
}

/* ---------- 4. O material, com as páginas passando ---------- */

function SolucaoSection({ content }: SectionProps) {
  const pages = items(content, "pages").filter((p) => str(p, "image_url"));
  return (
    <Section className="overflow-hidden">
      <Title c={content} />
      <Lead c={content} />
      <div className="af-esteira -mx-5 mt-10">
        <div className="af-esteira-trilho" style={{ animationDuration: `${Math.max(pages.length, 1) * 6}s` }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {pages.map((page, i) => (
                <li key={i} className="w-[210px] shrink-0 px-3 text-center @2xl/page:w-[240px]">
                  <div className="overflow-hidden rounded-[1.8rem] border-[7px] border-[#241d18] bg-white shadow-xl">
                    <img
                      src={str(page, "image_url")}
                      alt={copy === 0 ? `Página do material: ${plain(str(page, "title"))}` : ""}
                      width={520}
                      height={929}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-black text-ve-title">
                    <T c={page} k="title" />
                  </h3>
                  <p className="text-sm font-bold text-ve-blue">
                    <T c={page} k="text" />
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <ul className="ve-reveal mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-3">
        {texts(content, "chips").map((_, i) => (
          <li key={i} className="rounded-full border border-ve-border bg-white px-4 py-2 text-sm font-bold text-ve-title">
            <T c={content?.["chips"]} k={i} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 5. Cozinha ---------- */

function ExpertSection({ content }: SectionProps) {
  const image = str(content, "image_url");
  return (
    <Section tone="forte">
      <div className="af-claro ve-reveal mx-auto max-w-md overflow-hidden rounded-3xl p-5 text-center shadow-2xl">
        {image ? (
          <img src={image} alt="Mulher na cozinha com uma air fryer e um prato pronto" width={900} height={1000} loading="lazy" className="h-auto w-full rounded-2xl" />
        ) : null}
        <h2 className="mt-6 text-2xl leading-tight text-ve-title">
          <T c={content} k="title" />
        </h2>
        <p className="mt-4 pb-3 text-[1.02rem] leading-relaxed text-ve-text af-paragrafos">
          <T c={content} k="text" />
        </p>
      </div>
    </Section>
  );
}

/* ---------- 6. Receitas ---------- */

function ReceitasSection({ content }: SectionProps) {
  return (
    <Section>
      <Title c={content} />
      <Lead c={content} />
      <div className="mx-auto mt-9 grid max-w-5xl gap-6 @3xl/page:grid-cols-2">
        {items(content, "groups").map((group, gi) => (
          <div key={gi} className="af-forte ve-reveal rounded-3xl p-4 shadow-lg @xl/page:p-5">
            <h3 className="mb-4 text-center text-xl text-ve-title">
              <T c={group} k="title" />
            </h3>
            <div className="grid grid-cols-2 gap-3 @xl/page:gap-4">
              {items(group, "items").map((recipe, i) => (
                <article key={i} className="af-claro overflow-hidden rounded-2xl text-center">
                  {str(recipe, "image_url") ? (
                    <img src={str(recipe, "image_url")} alt={plain(str(recipe, "title"))} width={640} height={640} loading="lazy" className="aspect-square w-full object-cover" />
                  ) : null}
                  <div className="px-3 pb-4 pt-3">
                    <h4 className="text-[0.95rem] font-black leading-snug text-ve-title">
                      <T c={recipe} k="title" />
                    </h4>
                    <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-bold text-ve-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-ve-blue" aria-hidden />
                        <T c={recipe} k="time" />
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ListChecks className="h-3.5 w-3.5 text-ve-blue" aria-hidden />
                        <T c={recipe} k="ingredients" />
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12">
        <Title c={content} k="closing_title" />
        <Lead c={content} k="closing" />
        <div className="mt-7 flex justify-center">
          <Cta c={content} />
        </div>
      </div>
    </Section>
  );
}

/* ---------- 7. Benefícios ---------- */

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  dinheiro: Wallet,
  relogio: Timer,
  ponto: Flame,
};

function BeneficiosSection({ content }: SectionProps) {
  return (
    <Section tone="forte">
      <Title c={content} />
      <div className="mx-auto mt-10 grid max-w-5xl gap-9 @2xl/page:grid-cols-3">
        {items(content, "items").map((item, i) => {
          const Icon = ICONS[str(item, "icon").trim().toLowerCase()] ?? Flame;
          return (
            <div key={i} className="ve-reveal text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ve-accent text-[#8f2011]">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-xl text-ve-title">
                <T c={item} k="title" />
              </h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed text-ve-text">
                <T c={item} k="text" />
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- 8. Bônus ---------- */

function BonusSection({ content }: SectionProps) {
  return (
    <Section id="bonus">
      <Title c={content} />
      <Lead c={content} />
      <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-4 @2xl/page:gap-6">
        {items(content, "items").map((item, i) => (
          <article
            key={i}
            className={`ve-reveal w-[calc(50%-0.5rem)] overflow-hidden rounded-2xl bg-white pb-5 text-center shadow-lg @2xl/page:w-[calc(33.333%-1rem)] ${i % 2 ? "@2xl/page:rotate-1" : "@2xl/page:-rotate-1"}`}
          >
            {str(item, "image_url") ? (
              <img src={str(item, "image_url")} alt={`Capa do bônus ${plain(str(item, "title"))}`} width={560} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
            ) : null}
            <h3 className="mt-4 px-3 text-[1.02rem] leading-snug text-ve-title @2xl/page:text-lg">
              <T c={item} k="title" />
            </h3>
            <p className="mt-2 px-3 text-sm leading-relaxed text-ve-text">
              <T c={item} k="text" />
            </p>
            {plain(str(item, "old_price")) ? (
              <p className="mt-3 px-3 text-sm font-bold text-[#c4241a]">
                <T c={content} k="old_price_label" />{" "}
                <s className="whitespace-nowrap text-base decoration-2">
                  <T c={item} k="old_price" />
                </s>
                <strong className="mt-1 block text-lg font-black uppercase leading-none text-[#1f7a33]">
                  <T c={content} k="tag" />
                </strong>
              </p>
            ) : (
              <p className="mt-3 inline-block rounded-full bg-[#fbe6d6] px-4 py-1 text-xs font-black uppercase tracking-wide text-ve-blue">
                <T c={content} k="tag" />
              </p>
            )}
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Cta c={content} />
      </div>
    </Section>
  );
}

/* ---------- 9. Instagram (oculto até o perfil existir) ---------- */

function InstagramSection({ content }: SectionProps) {
  const handle = plain(str(content, "handle")).replace(/^@/, "");
  const slides = items(content, "slides").filter((s) => str(s, "image_url"));
  if (!handle && !slides.length) return null;
  return (
    <Section tone="forte" className="overflow-hidden">
      <Title c={content} />
      {handle ? (
        <a
          href={`https://www.instagram.com/${encodeURIComponent(handle)}/`}
          target="_blank"
          rel="noreferrer"
          className="af-claro ve-reveal mx-auto mt-8 flex max-w-sm items-center gap-4 rounded-2xl p-5 text-left shadow-xl"
        >
          {str(content, "image_url") ? (
            <img src={str(content, "image_url")} alt="" width={80} height={80} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" />
          ) : null}
          <span className="min-w-0 text-sm text-ve-text">
            <strong className="flex items-center gap-1 text-base text-ve-title">
              <AtSign className="h-4 w-4" aria-hidden />
              {handle}
            </strong>
            <span className="block font-bold"><T c={content} k="name" /></span>
            <span className="block"><T c={content} k="stats" /></span>
            <span className="block"><T c={content} k="bio" /></span>
          </span>
        </a>
      ) : null}
      {str(content, "text") ? <Lead c={content} /> : null}
      {slides.length ? (
        <div className="af-esteira -mx-5 mt-9">
          <div className="af-esteira-trilho" style={{ animationDuration: `${slides.length * 7}s` }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
                {slides.map((slide, i) => (
                  <li key={i} className="w-[260px] shrink-0 px-3">
                    <img src={str(slide, "image_url")} alt={copy === 0 ? `Comentário ${i + 1}` : ""} loading="lazy" className="h-auto w-full rounded-2xl" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
}

/* ---------- 10. Oferta ---------- */

/** Fica verdadeiro no instante em que o prazo do timer acaba. */
function useOfferEnded(): boolean {
  const end = parseDeadline(str(useContext(PageBlocksCtx)["af_timer"], "deadline"));
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    if (end === null) return setEnded(false);
    let id: ReturnType<typeof setTimeout>;
    const check = () => {
      const left = end - Date.now();
      setEnded(left <= 0);
      // setTimeout não aceita esperas maiores que ~24 dias; reavalia de hora em hora.
      if (left > 0) id = setTimeout(check, Math.min(left, 3_600_000));
    };
    check();
    return () => clearTimeout(id);
  }, [end]);
  return ended;
}

function OfertaSection({ content }: SectionProps) {
  const after = plain(str(content, "after_price"));
  // Acabou a oferta: vale o preço normal e, se houver, o checkout dele.
  const regular = useOfferEnded() && after !== "";
  const priceKey = regular ? "after_price" : "price";
  const url = ((regular && str(content, "after_url")) || str(content, "button_url")).trim();
  const ready = /^https:\/\//i.test(url);
  const buy = () => {
    if (!ready) return;
    trackInitiateCheckout(plain(str(content, "title")), parsePrice(str(content, priceKey)));
    window.location.href = appendUtmToUrl(url);
  };
  return (
    <Section tone="forte" id="oferta">
      <div data-offer="complete" className="af-claro ve-reveal mx-auto max-w-lg rounded-3xl px-5 py-8 text-center shadow-2xl @xl/page:px-9">
        {str(content, "image_url") ? (
          <img src={str(content, "image_url")} alt="Tudo na Air Fryer e os cinco bônus" width={1300} height={757} loading="lazy" className="mx-auto h-auto w-full" />
        ) : null}
        <h2 className="mt-5 text-3xl text-ve-blue">
          <T c={content} k="title" />
        </h2>
        <ul className="mx-auto mt-6 max-w-sm divide-y divide-ve-border/60 text-left">
          {texts(content, "items").map((_, i) => (
            <li key={i} className="flex items-start gap-3 py-2.5 font-bold text-ve-title">
              <span className="mt-0.5 font-black text-ve-blue" aria-hidden>✓</span>
              <span>
                <T c={content?.["items"]} k={i} />
                {/* O primeiro item é o produto principal: mostra o preço dele fora da oferta. */}
                {i === 0 && after && !regular ? (
                  <span className="text-ve-blue">
                    {" "}
                    (<T c={content} k="after_price" /> <T c={content} k="after_label" />)
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-bold text-ve-text">
          <T c={content} k={regular ? "after_price_label" : "price_label"} />
        </p>
        <p className="mt-1 font-[family-name:Lora] text-6xl font-bold leading-tight text-ve-blue">
          <T c={content} k={priceKey} />
        </p>
        <p className="text-sm font-bold text-ve-muted">
          <T c={content} k="price_note" />
        </p>
        <div className="mt-6 flex justify-center">
          {ready ? (
            <Cta c={content} k="button_text" onClick={buy} />
          ) : (
            <Cta c={{ label: "ABRE EM BREVE" }} k="label" disabled />
          )}
        </div>
      </div>
      <p className="mt-7 text-center font-bold text-ve-title">
        <T c={content} k="note" />
      </p>
    </Section>
  );
}

/* ---------- 11. Garantia ---------- */

function GarantiaSection({ content }: SectionProps) {
  return (
    <Section>
      <span className="ve-reveal mx-auto grid h-24 w-24 place-items-center rounded-full border-4 border-dashed border-ve-blue bg-white text-ve-blue">
        <ShieldCheck className="h-12 w-12" aria-hidden />
      </span>
      <div className="mt-5">
        <Title c={content} />
        <Lead c={content} />
      </div>
      <ul className="ve-reveal mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-3">
        {texts(content, "items").map((_, i) => (
          <li key={i} className="flex items-center gap-2 rounded-full border border-ve-border bg-white px-4 py-2 text-sm font-bold text-ve-title">
            <ShieldCheck className="h-4 w-4 text-ve-blue" aria-hidden />
            <T c={content?.["items"]} k={i} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 12. Perguntas ---------- */

function FaqSection({ content }: SectionProps) {
  return (
    <Section tone="forte">
      <Title c={content} />
      <Accordion type="single" collapsible className="mx-auto mt-8 max-w-2xl space-y-3">
        {items(content, "items").map((item, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="af-claro rounded-2xl border-0 px-5">
            <AccordionTrigger className="text-left text-base font-black text-ve-title hover:no-underline">
              <T c={item} k="question" />
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-ve-text">
              <T c={item} k="answer" />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-10 flex justify-center">
        <Cta c={content} />
      </div>
    </Section>
  );
}

function RodapeSection({ content }: SectionProps) {
  return (
    <footer className="bg-ve-bg px-5 py-9 text-center">
      <img src="/images/af/emblema.webp" alt="Tudo na Air Fryer" width={76} height={76} loading="lazy" className="mx-auto h-[76px] w-[76px]" />
      <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-ve-muted">
        <T c={content} k="text" />
      </p>
    </footer>
  );
}

export const SECTION_COMPONENTS: Record<string, ComponentType<SectionProps>> = {
  af_timer: OfferTimer,
  af_hero: HeroSection,
  af_depoimentos: DepoimentosSection,
  af_problema: ProblemaSection,
  af_solucao: SolucaoSection,
  af_expert: ExpertSection,
  af_receitas: ReceitasSection,
  af_beneficios: BeneficiosSection,
  af_bonus: BonusSection,
  af_instagram: InstagramSection,
  af_oferta: OfertaSection,
  af_garantia: GarantiaSection,
  af_faq: FaqSection,
  af_rodape: RodapeSection,
};
