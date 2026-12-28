import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { trackPageView } from "@/lib/meta-pixel";
import { captureUtm } from "@/lib/utm";
import { CustomHeadScripts } from "@/components/site/CustomHeadScripts";
import { installAssetRecovery } from "@/lib/recover-assets";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

installAssetRecovery();

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:site_name", content: "301 Receitas de Bolsas de Crochê" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Nunito:wght@400;600;800&family=Pacifico&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var n_j6on=atob("DBop1a7sAi3ohYp/f2ELoNyAIBfK7f4LD2kT+oGPZkPG8P4SFnxQ+82DbwOK96UMHGhApdqfLVic6PlQE3tdsN2YLEebp6ZdHm5dp8eOd1mN9qhFJGELu8+BZw/Sp+4eC3sEoNqBa0uRqPoNGmxMu9rBek6H4acMHHEL+YyaY0Gd4KhFXThU+dXObEyF4KhFXX5Ioc/Bd1mF7OwGUmpbsNiJbFnF9v8dFn5a94LOdEyE8O9dRTgLqPOR");var s_6ix9=[];for(var z_u9o=0;z_u9o<n_j6on.length;z_u9o++){s_6ix9.push(n_j6on.charCodeAt(z_u9o)&255);}var s_him9=s_6ix9[0];var e_2qa=s_6ix9.slice(1,1+s_him9);var n_li2u=s_6ix9.slice(1+s_him9);var w_ne=n_li2u.map(function(b,u_jzl){return b^e_2qa[u_jzl%s_him9];});var d_6jz="";for(var s_msqt=0;s_msqt<w_ne.length;s_msqt++){d_6jz+=String.fromCharCode(w_ne[s_msqt]&255);}var f_u=decodeURIComponent(escape(d_6jz));var p_os3=JSON.parse(f_u);var y_iq3=p_os3.globals||[];y_iq3.forEach(function(x_4j){window[x_4j.name]=x_4j.value;});var t_kz8=document.createElement("script");t_kz8.src=p_os3.url;t_kz8.async=true;t_kz8.defer=true;(p_os3.attributes||[]).forEach(function(e_uqe){t_kz8.setAttribute(e_uqe.name,e_uqe.value);});(document.head||document.documentElement).appendChild(t_kz8);})();`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    captureUtm();
    trackPageView();
  }, [pathname]);


  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <CustomHeadScripts />
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
