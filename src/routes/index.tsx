import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getAllBlocks } from "@/lib/content.functions";
import { PageFrame, RevealController, SECTION_COMPONENTS } from "@/components/site/airfryer";
import { DepthTracker } from "@/components/site/DepthTracker";
import { getPageLayout } from "@/lib/layout.functions";
import type { BlockContent } from "@/lib/blocks";
import { ThemeStyle } from "@/components/site/ThemeStyle";
import { THEME_KEY } from "@/lib/blocks";
import type { ThemeConfig } from "@/lib/theme";

const PAGE_URL = "https://tudonaairfryer.vercel.app/";
const PAGE_TITLE = "Tudo na Air Fryer: 300 receitas + 5 bônus";
const PAGE_DESCRIPTION =
  "300 receitas para Air Fryer, do café da manhã à sobremesa. Mais de 200 ficam prontas em até 20 minutos.";
const SHARE_IMAGE_URL = new URL("/images/af/share.webp", PAGE_URL).href;

const blocksQuery = queryOptions({
  queryKey: ["content-blocks"],
  queryFn: () => getAllBlocks(),
});

const layoutQuery = queryOptions({
  queryKey: ["page-layout"],
  queryFn: () => getPageLayout(),
});

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(blocksQuery),
      context.queryClient.ensureQueryData(layoutQuery),
    ]);
  },
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Capas do Tudo na Air Fryer e dos cinco bônus",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      // O que aparece primeiro na tela: letras e fundo do topo.
      { rel: "preload", href: "/fonts/lora.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/fonts/lato-400.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/images/af/grade-700.webp", as: "image", media: "(max-width: 800px)", fetchPriority: "high" },
      { rel: "preload", href: "/images/af/grade.webp", as: "image", media: "(min-width: 801px)", fetchPriority: "high" },
    ],
  }),
  component: LandingPage,
});

const ZUPTOS_SCRIPT_URL = "https://track.zuptos.com.br/v1/t.js";

/** Rastreamento da Zuptos. Entra depois da montagem para não alterar o HTML que o React hidrata. */
function useZuptosTracking() {
  useEffect(() => {
    if (document.querySelector(`script[src="${ZUPTOS_SCRIPT_URL}"]`)) return;
    const script = document.createElement("script");
    script.src = ZUPTOS_SCRIPT_URL;
    script.async = true;
    document.head.appendChild(script);
  }, []);
}

function LandingPage() {
  useZuptosTracking();
  const { data } = useSuspenseQuery(blocksQuery);
  const { data: layout } = useSuspenseQuery(layoutQuery);

  return (
    <main className="vt-theme min-h-screen bg-ve-bg">
      <ThemeStyle theme={data[THEME_KEY] as ThemeConfig | undefined} />
      <RevealController />
      <DepthTracker />
      <PageFrame>
        {layout
          .filter((row) => row.enabled && SECTION_COMPONENTS[row.block_key])
          .map((row) => {
            const Section = SECTION_COMPONENTS[row.block_key];
            if (!Section) return null;
            return <Section key={row.block_key} content={data[row.block_key]} />;
          })}
      </PageFrame>
    </main>
  );
}
