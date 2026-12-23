import { createFileRoute, Link } from "@tanstack/react-router";
import { BLOCKS, EXTRA_BLOCKS } from "@/lib/blocks";

export const Route = createFileRoute("/_admin/admin/")({
  head: () => ({ meta: [
    { title: "Blocos da página — 301 Receitas de Bolsas de Crochê" },
    { name: "description", content: "Gerencie o conteúdo de 301 Receitas de Bolsas de Crochê." },
    { property: "og:title", content: "Blocos da página — 301 Receitas de Bolsas de Crochê" },
    { property: "og:description", content: "Gerencie o conteúdo de 301 Receitas de Bolsas de Crochê." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: AdminHome,
});

function AdminHome() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-foreground">Blocos da página</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Escolha um bloco para editar textos, listas e imagens. As alterações aparecem na página
        pública assim que você salvar.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {BLOCKS.map((block, index) => (
          <Link
            key={block.key}
            to="/admin/blocos/$blockKey"
            params={{ blockKey: block.key }}
            className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
          >
            <span className="text-xs text-muted-foreground">Bloco {index + 1}</span>
            <p className="font-semibold text-foreground">{block.label}</p>
          </Link>
        ))}
        {EXTRA_BLOCKS.map((block) => (
          <Link
            key={block.key}
            to="/admin/blocos/$blockKey"
            params={{ blockKey: block.key }}
            className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
          >
            <span className="text-xs text-muted-foreground">Extra</span>
            <p className="font-semibold text-foreground">{block.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
