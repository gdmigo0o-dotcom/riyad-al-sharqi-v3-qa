# Final QA launch audit — 2026-10-08

Decision: **not ready for launch**. Product creation and all pricing work are skipped per owner instruction. No products, settings, activation, publication or payment changes were made in this audit.

## Fresh authenticated verification
- Salla Partners authenticated successfully. QA theme **1831698089**, رياض الشرقي V3 اختبار, is under development; reviews 0 and publication record 0. Branch main. Original theme 1407602712 was not opened or changed.
- QA editor entered at `https://s.salla.sa/themes/editor/draft-1112074893`. Header explicitly shows QA development name, **غير منشور** (unpublished), and demo indicator. Preview renders Riyad printing homepage rather than default fashion layout; dynamic catalog remains demo fashion content.
- Demo destination remains store 981304510, dev-xygvn4fcrpdgoo5v (verified preceding Phase 3 checkpoint); Partners QA page lists Riyad Al Sharqi Demo. No signed links, credentials or account numbers are stored here.

## Customization and saving
Custom design settings load: brand tagline/logo, hero image/title/description/button/link, category images/text/links, promotional images/text/links, and desktop/mobile service labels/icons. Multilingual AR controls are present. Save Changes button exists. Homepage save is disabled when unchanged.

Save/reopen **persistence is not verified**. Navigating from the exact QA draft opens generic `/themes/editor/theme-options`; QA/unpublished header remains, but the URL no longer identifies the draft. Blank optional fields and default repeatable rows are displayed. Submitting an unchanged/empty settings form could persist defaults or alter preview appearance; a browser-only read does not establish backend write isolation. No field edits or save were performed. Prior save blocker remains until Salla confirms draft-specific scope or a disposable draft-only test is independently proven. This is a verification gap, not a confirmed theme defect.

## Fresh merchant configuration audit
| Area | Dashboard evidence | Launch blocker |
| --- | --- | --- |
| Payments `/payments` | Store explicitly unverified; electronic-payment activation disabled. Existing bank entry labelled Demo Account (details omitted). Other payment-provider entries offered; connection/test status not established | Real merchant verification, approved payment configuration and documented sandbox flow required. No payment performed |
| Shipping `/shipping` | All 15 listed carriers show disabled, including Aramex, SMSA, DHL and others. Displayed starting fees are provider offers, not approved business rates | Enable approved fulfillment only after owner authorization; verify rates/regions, pickup, product weights/dimensions and oversized banners. No carriers changed |
| Policies `/channel/pages` | Empty-state: Create your first informational page | Shipping, returns/reprints, privacy, terms and artwork approval pages absent |
| Contact/branding | QA preview uses demo store name, support@salla.dev, 8001111210 and Salla social/app links | Real business identity and approved contacts missing |
| Catalog/navigation | Existing 20 fashion products; English preview still contains Arabic product/category names from store data. Printing category and guide/quote links use #ras-products fallback | Owner-managed printing catalog and real category/guide/quote destinations required; do not override native category translations |

Store settings are shared with the active demo storefront; no write is authorized or attempted. This audit covers the demo, not an independently verified production launch account.

## Prior evidence retained, without repeated tests
30/30 automated source tests and production build passed at previous verified source checkpoint, with nine non-blocking Sass/performance warnings. Native guest cart quantity/option persistence verified previously. No source change here, so no repeated build/tests. This report does not claim fresh desktop/mobile visual testing, authenticated commerce tests, file-upload tests, customization persistence or sandbox checkout.

## Exact remaining launch gates
1. Owner-managed printing catalog configuration; pricing work remains skipped with no price questions pending. Verify required upload options on real printing drafts before release.
2. Approved merchant identity/payment setup and independently authorized sandbox checkout; do not use demo bank data for launch.
3. Approved shipping services/rates/regions and printing fulfillment details.
4. Supply business contacts and approve bilingual policies; wire actual category, guide and quote links after IDs/pages exist.
5. Verify draft-only customization save scope and complete reversible save/reopen test without shared live settings.
6. Complete customer-authenticated login/wishlist, real printing options/uploads and final AR/EN responsive checks after final content; separate explicit publication/activation approval required.

## Preview and recovery
Editor: https://s.salla.sa/themes/editor/draft-1112074893
Arabic preview: https://salla.design/ar/dev-xygvn4fcrpdgoo5v?preview=true
English preview: https://salla.design/en/dev-xygvn4fcrpdgoo5v?preview=true
Preview requires authenticated editor session. QA theme remains unpublished. No remote configuration changes to roll back. Baseline QA documentation commit before audit: 82af07e349c6b15c8191d27f726a76b6844cd00d. Obtain enclosing final report commit with git rev-parse HEAD. Original repository and storefront untouched.
