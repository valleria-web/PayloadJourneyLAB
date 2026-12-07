# PJLAB-PAPERS-001 — Activate Papers Repository

Date: December 2, 2026. **Status: Review Pending**.

## Structural findings

The site uses Next.js 14 App Router, shared SiteHeader/MobileNavigation/SiteFooter components, typed navigation and route registries, shared metadata helpers, and a sitemap derived from public routes. The existing information-architecture registry reserved `/papers` with the lifecycle “Awaiting first genuine paper.” No active paper route existed. `WhitePapersSection` aliases LabLog; the older `siteContent.whitePapers` data contains unrendered editorial placeholders and a disabled future CTA. Those placeholders remain unrendered.

The canonical HKI-001 HTML contains a complete Portuguese document, author attribution, 15 sections, SVG diagrams, references, document controls, responsive/print CSS, and `noindex, nofollow`. Git tracked its directory as `HKI`; it was renamed to `hki` to match the required path on case-sensitive deployment systems. The rename is staged by `git mv`; other changes remain unstaged. No commit, push or deployment was performed.

## Architecture and routing

- `/papers` reuses the site's navigation, layout, typography, metadata and continuation components. Its single publication entry contains all requested editorial metadata and a functional Read Paper link. The existing architecture reservation is activated; no duplicate repository is introduced.
- `/papers/the-human-knowledge-incorporation-society` is a statically generated HTML route handler. It reads the canonical file at build time and returns its entire HTML, adding only draft Article JSON-LD to the head and an HTTP `X-Robots-Tag: noindex, nofollow` header. The source's meta directive is retained. The complete document is readable without JavaScript or an iframe.
- `content/papers.ts` is the publication catalog. Future entries can supply a slug, source and editorial metadata; this initial renderer deliberately requires draft indexing controls. Approval/indexing changes require a separate reviewed change. Rebuild whenever the canonical source changes.
- `/papers` is included in the sitemap; the draft document is excluded. No `datePublished`, peer-review status, scientific validation, or approved authorship claims are added to the schema. Original proposed authorship remains unchanged in the HTML.
- `/papers` was already the reserved canonical repository path. `/white-papers` was only an unimplemented future-route label. `/hki/the-human-knowledge-incorporation-society` appears only as a proposed route inside the draft. Neither was an existing public route, so no compatibility redirect is necessary. The source's proposed-route record is preserved for author review; reconcile it with the implemented `/papers/...` route at editorial approval.

## Files

Created:

- `app/papers/page.tsx`: repository landing page.
- `app/papers/[slug]/route.ts`: canonical-source HTML response.
- `content/papers.ts`: publication catalog.
- `scripts/verify-papers.mjs`: integrity, metadata, sitemap, navigation and unknown-slug checks.
- This report and `docs/dev/img/papers/` screenshot/validation artifacts.

Modified:

- `content/routes.ts`, `content/site.ts`, `types/content.ts`: metadata, primary navigation, active area and contextual continuation.
- `content/public-information-architecture.ts`: activate the existing Papers entry.
- `package.json`: add `verify:papers`.
- `scripts/verify-navigation-discovery.mjs`: include the new route and navigation entry.
- `docs/research/README.md`: identify the first canonical research artifact and its editorial state.
- `docs/product/website/information-architecture/public-information-architecture-v1.0.md`: record the superseding Papers decision.
- Canonical HTML path renamed from `docs/research/HKI/` to `docs/research/hki/`; bytes unchanged.

## Validation

- `npm.cmd run lint`: passed, no warnings or errors.
- `npx.cmd tsc --noEmit`: passed. No dedicated typecheck script exists.
- `npm.cmd run build`: passed; both new routes are statically generated.
- `npm.cmd run verify:papers`: passed against the production server. The served HTML, after removing the added JSON-LD script, equals the canonical source exactly. Unknown slugs return 404.
- `npm.cmd run verify:navigation-discovery`: passed across 19 routes, six primary navigation items, active areas, redirect compatibility, sitemap and discovery depth.
- `npm.cmd run verify:public-information-architecture`: passed, including existing method/case semantics, metadata and internal links/fragments.
- Headless Chrome through the already available Playwright installation: passed at 1440, 1024, 390 and 320 px. Checked Read Paper navigation, mobile menu/Escape behavior, no horizontal overflow, all 15 document sections, all fragment targets and preserved robots metadata. No dependency was added.
- Canonical file compared byte-for-byte with `HEAD:docs/research/HKI/the-human-knowledge-incorporation-society.html`: identical. SHA-256: `2908940536287D2D9B7D675B8B2C2CE47D3B6DF7BB2B597933379DA03666393B`.

The build emitted non-fatal webpack cache snapshot warnings. The local production server also reported the existing optional Sharp recommendation. Neither prevented rendering or validation.

## Screenshots

- [Repository — desktop, 1440 px](img/papers/repository-1440.png)
- [Repository — mobile, 390 px](img/papers/repository-390.png)
- [Full document — desktop, 1440 px](img/papers/document-1440.png)
- [Full document — mobile, 390 px](img/papers/document-390.png)
- [Browser validation results](img/papers/validation.json)

## Publication readiness

Implementation is ready for review, not deployed. Author approval, bibliography review and reconciliation of the draft's proposed route remain editorial work. Keep the draft noindex and outside the sitemap until approved. Indexing directives are crawler controls, not access control; this ticket adds no authentication. No intellectual content, methodology or experiment was changed.
