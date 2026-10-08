# Riyad Al Sharqi V3 QA handoff

Checkpoint: 2026-10-07 (Asia/Riyadh). Verified source commit:
`e52a8432a9e71bfec3ddb840aee54c68ebf20eb6`, branch `main`.
This document is committed separately; obtain its enclosing commit with `git rev-parse HEAD`.

## Safety and destination

- Private QA repository: https://github.com/gdmigo0o-dotcom/riyad-al-sharqi-v3-qa
- Only this QA repository may receive changes, commits, or pushes.
- Never modify the original V3 repository, theme 1407602712, or draft 44468750.
- Never publish, activate, or deploy the QA theme or change the live storefront.
- No CLI/watch or automatic-upload process was started for this checkpoint.
- User explicitly approved enabling English on demo store 981304510; this was done and verified. Do not alter other store settings.

## Salla preview

- Demo store: `981304510`, domain `dev-xygvn4fcrpdgoo5v`.
- QA development theme: `1831698089`, Arabic name `رياض الشرقي V3 اختبار`, English name `Riyad Al Sharqi V3 QA`.
- Theme status observed: under development, publication record 0.
- Latest unpublished QA draft: `1112074893`.
- Editor: https://s.salla.sa/themes/editor/draft-1112074893
- Arabic preview: https://salla.design/ar/dev-xygvn4fcrpdgoo5v?preview=true
- English preview: https://salla.design/en/dev-xygvn4fcrpdgoo5v?preview=true
- Preview links need an authenticated editor/preview session. Never save signed authentication URLs or tokens.
- Earlier drafts 506283960, 862446213, and 2060676737 are older immutable preview snapshots. Use the latest editor. A fresh Partners QA preview creates a new unpublished snapshot.
- `lang=en` alone did not switch the live preview; the `/en/` route worked.

## Completed and verified

- Import HTTP 422 was caused by a duplicate theme name. Only QA metadata names were changed; separate theme import succeeded.
- Approved navy/gold design, reference artwork, fonts, images, RTL/LTR behavior preserved.
- Native account/cart header captions corrected, cart amount hidden to match reference.
- Wishlist accessibility label falls back to translated Twig text when the native JS translation returns a raw key; regression test added.
- Long demo product descriptions wrap within mobile width.
- Earlier safety fixes retained: wishlist routing, sorting/filter handling, escaped product/category markup, malformed menus, and removal of inherited demo defaults.
- Arabic and English desktop (1660px) and mobile (390px) inspected; no document horizontal overflow.
- English tablet 768px checked; no horizontal overflow.
- Hero copy remains on the desktop image's left safe area in both languages, with English heading/description/benefits/CTA.
- Mobile navigation inspected; native product details/options render. Mobile product width verified 390px with overflow-wrap anywhere.
- All 183 remote files matched the verified local QA candidate before adding this handoff.
- QA source commits: 845df84 (unique names), 3707fcc (header/wishlist), e52a843 (mobile description wrap).

## Tests and build

- `npm test`: 30/30 passed, zero failures; rerun at handoff preparation.
- `npm run production`: exit 0, webpack 5.108.4, final build completed after fixes.
- Nine non-blocking webpack warnings: five individual Sass @import deprecations, one repetitive-deprecation summary, three performance warnings (hero asset size, app entrypoint size, code-splitting recommendation).
- Additional Tailwind notice: line-clamp plugin is included by default.
- Twig structural checks are not a full runtime Twig compiler; the real preview provided rendering verification.

## Remaining limitations / unfinished verification

- Demo store contains fashion products/categories and Arabic store metadata, not the printing catalog. Preserve dynamic Salla data; configure real content/translations in Salla later.
- Demo maintenance notice remains enabled and Arabic in English. Do not disable or translate store-wide content without authorization.
- Arabic branding printed in reference image artwork cannot be translated through text settings; original high-resolution assets are pending.
- Several temporary category/promo links use #ras-products; owner must supply final destinations through customization settings.
- Demo product description arrives as unformatted text; theme now wraps it safely.
- End-to-end authenticated wishlist/account, file upload, cart-to-checkout and payment completion were not fully exercised. Do not place orders or incur charges without explicit approval.
- No further confirmed visual bug remained at checkpoint. Store content limits exact reference matching.

## Local locations and evidence

- QA git candidate: `/Users/migo0o/Documents/Codex/2026-10-06/riyad-al-sharqi-v3-git-reset/work/qa-repository-candidate`
- Dependency-equipped isolated build copy: `/Users/migo0o/Documents/Codex/2026-10-06/riyad-al-sharqi-v3-git-reset/work/isolated-qa/Riyad-Al-Sharqi-V3`
- Original project, do not edit: `/Users/migo0o/riyad-theme-final/Riyad-Al-Sharqi-V3`
- Screenshots: `/Users/migo0o/Documents/Codex/2026-10-06/riyad-al-sharqi-v3-git-reset/outputs/`
- Evidence filenames: qa-ar-desktop-final.png, qa-ar-mobile-final.png, qa-en-desktop-final.png, qa-en-mobile-final.png, qa-en-mobile-menu-final.png, qa-product-mobile-final.png, demo-english-enabled.png, qa-verified-footer.png.
- Candidate intentionally excludes node_modules. Run tests/build in isolated build copy, after checking tracked source matches candidate. QA webpack watcher is disabled.

## Exact resume procedure

1. Read this file first. Inspect git state before editing; do not reset, delete or overwrite unrelated changes.
2. Verify private repository, origin, branch and remote checkpoint:

```sh
cd /Users/migo0o/Documents/Codex/2026-10-06/riyad-al-sharqi-v3-git-reset/work/qa-repository-candidate
git status --short
git remote -v
git branch --show-current
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

3. Check for Salla/watch processes read-only. Do not start watch/upload to resume.
4. Open the latest editor URL above, verify QA identity and unpublished state, then use Arabic/English preview routes. Restore browser control through supported browser tools; do not expose signed URLs.
5. Review existing screenshots; do not repeat completed checks unless source/backend changes justify it. Continue only remaining QA-specific defects or explicitly authorized live commerce checks.
6. After any new fix, synchronize only changed QA source files into the isolated build copy, then:

```sh
cd /Users/migo0o/Documents/Codex/2026-10-06/riyad-al-sharqi-v3-git-reset/work/isolated-qa/Riyad-Al-Sharqi-V3
npm test
npm run production
```

7. Copy only changed generated artifacts back to the QA candidate. Inspect diff, commit verified fixes, and push only the private QA origin. Never touch original repo. Reopen Partners QA preview for a fresh snapshot if Twig/JSON/assets changed; record new draft ID and evidence here.
8. Stop browser automation safely at a checkpoint. Keep the unpublished QA editor available; never click publish/activate.

## Recovery

Verified source can be recovered from e52a8432a9e71bfec3ddb840aee54c68ebf20eb6 into a new isolated checkout without modifying the current/original project. Preview snapshots remain unpublished. Do not force-push or perform destructive resets. Screenshots are local evidence outside the Git repository; retain the outputs directory.

## Resume update — 2026-10-08

- Read this handoff directly from private GitHub; matched local bytes. Local/remote main both matched d693480a5104b63bfd36c6737c3b655dedcce0ac; working tree clean at resume.
- Corrected QA support_url to the QA repository issues page; original repository untouched. No appearance/source functionality changed.
- Build copy package.json metadata now matches candidate; dependency versions/scripts unchanged.
- See QA_LAUNCH_READINESS.md for concrete launch gates and customization setting IDs.
- Browser availability: Chrome extension was not connected; available in-app browser opens Salla login. Live QA theme/draft status could not be reverified without user authentication. Existing draft 1112074893 remains the last verified snapshot, not a new verification claim.
- Process inventory unavailable: pgrep reported sysmond service unavailable. No Salla/watch process was started. Do not claim independently verified absence of external watchers.
- Prior AR/EN visual evidence retained; completed layout checks were not repeated unnecessarily.
- After metadata correction, 30/30 tests passed and production build exited 0 with the same nine warnings. All generated public artifacts match the candidate byte for byte; no generated files required a new commit.
- Updated commit is the enclosing commit of this document (`git log -1 --format=%H -- QA_HANDOFF.md`); verify remote main before resume.

## Commerce resume checkpoint — 2026-10-08

See QA_COMMERCE_AUDIT.md and QA_CATALOG_PROPOSAL.md. Native guest login/wishlist gating and option/cart addition tested; test cart cleaned. Quantity UI hydration discrepancy needs follow-up. Partners remains signed out. No settings saves, uploads, checkout, orders, publication or source fixes. Evidence screenshots are now in the QA repository.

## Phase 1 guest QA checkpoint — 2026-10-08

See QA_PHASE1_RESULTS.md. Settled cart quantity2/SAR348/XL persists across reload; decrease1/SAR174 works; test cart cleaned. Required option validation passed; XS/XL same174. Local printing fixture prepared, not created remotely. Search browser typing, absent demo filters, native discounted-price ordering, upload/tier fixture, authentication, sandbox checkout and safe settings persistence remain blocked as documented. Automated tests30/30 pass; no source fixes.

## Phase 2 preparation checkpoint — 2026-10-08

Five bilingual printing drafts/categories/options and marked SVG placeholders prepared in phase2/. Prices/adjustments remain null pending approval. See phase2/LAUNCH_APPROVALS.md for payment/shipping/policy/contact audit and exact approvals. No remote product/category/settings writes; no source or approved visual changes; no publication/activation.

## Phase 3 checkpoint — 2026-10-08

See phase3/PROGRESS.md. Merchant demo 981304510 verified; 0 products and 0 categories created. Required blank price blocks native product creation; category hidden visibility unavailable in observed dialog. Owner pricing work permanently skipped; no further price approval request. No source/theme/store changes. Obtain documentation commit using git rev-parse HEAD.

## Authenticated final readiness checkpoint — 2026-10-08

See phase3/FINAL_QA_REPORT.md. QA 1831698089 verified under development/publication record 0; draft1112074893 explicitly unpublished. Payment activation blocked by unverified merchant, all listed carriers disabled, no policy pages. Customization controls load; safe save scope/persistence still unresolved. No remote writes or source changes. Product creation/pricing skipped per owner.

## Theme-only final checkpoint
See THEME_DELIVERY.md. Final 31/31 tests and production build pass. Optional slider inherited default removed. Partners still development/publication record0/private; not certified installable. Store/catalog work stopped. Safe remote customization persistence and release prerequisites remain unresolved.
