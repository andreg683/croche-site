<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep page-specific sharing metadata and canonical links in leaf route head() definitions; the root holds only sitewide defaults to avoid inherited stale previews and duplicate canonicals.
- Sales page sections are registered once in `SECTION_COMPONENTS` (src/components/site/sections.tsx), keyed by `content_blocks.block_key`; the public page and the admin visual editor both render from it so they never drift.
- Sales page colors come from `--ve-*` CSS variables scoped to `.vt-theme`; the theme editor only overrides those variables (see `COLOR_VARS` in src/lib/theme.ts), so new sections must use `ve-*` tokens, never fixed colors.
- Sales page responsive layout uses container queries (`@xl/page:` etc. on the `.ve-page` container), not viewport breakpoints, so the editor's phone preview matches real phones.

- Current offer fallback content lives in `src/lib/crochet-content.ts` and is persisted into existing content blocks so public rendering and admin editing share the same offer.
- Default checkout destinations live in `src/lib/checkout-links.ts`; persisted plan URLs remain authoritative so manual admin changes are preserved.
- Offer bonus displays reference the existing bonus block through `bonus_block_key` instead of duplicating its materials, so cover and description edits stay synchronized.

- Admin access is granted via `public.user_roles` + `has_role()`; content, analytics reads and image uploads are admin-only in RLS, so a merely signed-in account cannot edit.

- The special-offer popup (`ExitIntentPopup` in sections.tsx) opens ONLY when the basic-plan (R$ 13,90) button is clicked (`openExitOffer()` dispatches a window event); it never opens on page load, on exit intent, or from any other button. Its own checkout is `EXIT_POPUP_CHECKOUT_URL`; the "prefiro o plano básico" option closes it and continues to the basic plan checkout. It portals to body inside a `.vt-theme` wrapper so it sits above sections and keeps theme tokens.
