import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getAllBlocks } from "@/lib/content.functions";
import {
  PageFrame,
  RevealController,
  ExitIntentPopup,
  SECTION_COMPONENTS,
} from "@/components/site/sections";
import { NotificationToasts } from "@/components/site/NotificationToasts";
import { getPageLayout } from "@/lib/layout.functions";
import type { BlockContent } from "@/lib/blocks";
import { ThemeStyle } from "@/components/site/ThemeStyle";
import type { ThemeConfig } from "@/lib/theme";
import shareImage from "@/assets/croche-hero.webp.asset.json";

const PAGE_URL = "https://croche-site.vercel.app/";
const PAGE_TITLE = "301 Receitas de Bolsas de Crochê";
const PAGE_DESCRIPTION =
  "Um guia visual e passo a passo para aprender crochê desde os pontos básicos, desenvolver suas habilidades e criar peças artesanais.";
const SHARE_IMAGE_URL = new URL(shareImage.url, PAGE_URL).href;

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
      { property: "og:image:width", content: "1536" },
      { property: "og:image:height", content: "1024" },
      {
        property: "og:image:alt",
        content: "301 Receitas de Bolsas de Crochê — capa ilustrativa do material com agulha e novelos",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: LandingPage,
});

function LandingPage() {
  const { data } = useSuspenseQuery(blocksQuery);
  const { data: layout } = useSuspenseQuery(layoutQuery);

  return (
    <main className="vt-theme min-h-screen bg-ve-bg">
      <ThemeStyle theme={data["theme"] as ThemeConfig | undefined} />
      <RevealController />
      <PageFrame blocks={data}>
        {layout
          .filter((row) => row.enabled && SECTION_COMPONENTS[row.block_key])
          .map((row) => {
            const Section = SECTION_COMPONENTS[row.block_key];
            if (!Section) return null;
            return <Section key={row.block_key} content={data[row.block_key]} />;
          })}
        <ExitIntentPopup />
      </PageFrame>
      <NotificationToasts content={data["notificacoes"]} />
    </main>
  );
}
