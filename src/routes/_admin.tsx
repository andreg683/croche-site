import { createFileRoute, Link, Outlet, redirect, useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { BLOCKS, POPUP_KEY } from "@/lib/blocks";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_admin")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/admin/login" });
    return { user: data.user };
  },
  component: AdminLayout,
  errorComponent: () => (
    <div className="p-8 text-sm text-muted-foreground">
      Não foi possível carregar o painel. Recarregue a página.
    </div>
  ),
});

function AdminLayout() {
  const router = useRouter();

  async function signOut() {
    await supabase.auth.signOut();
    await router.navigate({ to: "/admin/login", replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30 md:flex-row">
      <aside className="border-b border-border bg-card p-4 md:w-72 md:border-b-0 md:border-r">
        <Link to="/admin" className="block text-lg font-bold text-foreground">
          Painel 301 Receitas de Bolsas de Crochê
        </Link>
        <nav className="mt-4 space-y-1">
          <Link
            to="/admin/editor"
            className="block rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            🎨 Editor Visual
          </Link>
          <Link
            to="/admin/ordem"
            className="block rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            ↕ Ordem e Visibilidade
          </Link>
          <div className="my-2 border-t border-border" />
          {BLOCKS.map((block, index) => (
            <Link
              key={block.key}
              to="/admin/blocos/$blockKey"
              params={{ blockKey: block.key }}
              className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
              activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
            >
              {index + 1}. {block.label}
            </Link>
          ))}
        </nav>
        <nav className="mt-4 border-t border-border pt-4">
          <Link
            to="/admin/blocos/$blockKey"
            params={{ blockKey: POPUP_KEY }}
            className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            💬 Pop-up
          </Link>
          <Link
            to="/admin/notificacoes"
            className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            🔔 Notificações
          </Link>
          <Link
            to="/admin/analytics"
            className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            📊 Analytics
          </Link>
          <Link
            to="/admin/scripts"
            className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent"
            activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-semibold" }}
          >
            🧩 Scripts
          </Link>
        </nav>
        <div className="mt-6 space-y-2">

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="block rounded-md border border-input px-3 py-2 text-center text-sm font-medium"
          >
            Ver página
          </a>
          <Button variant="ghost" size="sm" className="w-full" onClick={() => void signOut()}>
            Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
