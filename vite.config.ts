// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    // inlineCss: o estilo vai dentro da página, sem esperar outro arquivo antes da primeira tela.
    server: { entry: "server", build: { inlineCss: true } },
  },
  // A Vercel guarda a página pronta e entrega na hora, renovando a cada 30 s.
  // allowQuery vazio: visitas com utm/fbclid diferentes usam a mesma cópia (o rastreamento lê a URL no navegador).
  // (os tipos do pacote ainda não listam routeRules, mas ele repassa a opção ao Nitro)
  nitro: { routeRules: { "/": { isr: { expiration: 30, allowQuery: [] } } } } as object,
});
