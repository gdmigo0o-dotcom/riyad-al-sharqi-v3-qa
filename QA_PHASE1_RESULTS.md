# Phase 1 results — 2026-10-08

Baseline verified: clean main1102b0bb1bd046020d11d2f35e596ad069bcc3da matched remote origin. Read existing handoff and commerce audit before testing. Saved draft1112074893 opens as QA development/unpublished; no publication/activation attempted.

## Results

- Missing required size: native validation rejects empty selection.
- XS and XL selection: SAR174 displayed in both cases. XL preserved in cart after hydration/reload. These options have equal demo price; no tier/surcharge pricing claim.
- Fully hydrated guest cart: quantity1/SAR174 → quantity2/SAR348. Reload preserves quantity2, XL, line total and summary348. Decrease returns quantity1/SAR174. Earlier discrepancy occurred while options/quantity were still hydrating; no source bug confirmed from it.
- Removed only this test cart line; reload confirms empty. No order/payment submitted.
- Listing sort control accepts low-to-high and keeps preview=true in URL. Six cards hydrate. Displayed discounted prices59,74,84,84,83,174 are not strictly ascending. Native backend controls product order/prices; sorting correctness requires controlled fixture prices or native backend investigation, not a CSS/template replacement.
- Native search textbox observed but fill and typing repeatedly time out through browser control, including a fresh listing tab. Browser limitation blocks full search suggestions/results verification; no theme search bug confirmed.
- Listing exposes no filter controls in current demo response; live filter interaction remains unverified. Automated regression coverage passes.
- Automated suite rerun:30 passed,0 failed. No source changes; production build last verified passing with9 warnings and generated files unchanged.

## Printing fixture

Prepared qa-fixtures/printing/product-blueprint.json and synthetic PNG positive/TXT negative upload samples locally only. Blueprint validated and PNG generated with valid CRCs. This is not mock storefront commerce or a Salla API payload. No remote product/resource/settings created.

Desired test matrix:100 standard50,250 matte100, quantity2=200; required artwork; desired PDF/PNG5MiB limit; negative type/size validation and attachment/options persistence. Values are arbitrary QA values, not real prices; actual supported native restrictions must be checked.

## Blocked tests and exact next authorizations

1. Native upload and tier-price testing: approve creation/use of a separate disposable demo store/catalog environment and creation of the unpublished printing fixture. Verify destination IDs first. Existing demo981304510 shares catalog with its active storefront; user forbids live changes, so it was not modified.
2. Wishlist/customer persistence: dedicated approved demo customer and manual OTP authentication needed.
3. Checkout: independently verify no-charge sandbox mode and authorize a sandbox test transaction. No real order/payment permitted; none attempted.
4. Customization persistence: authenticate Partners and prove exact QA-draft save destination; then approve a reversible QA-only value change/save/reopen/restore. No live setting changes.
5. Search: restore browser typing control or permit manual guest search interaction; do not change source merely to work around automation.
6. Filters/pagination and discounted-price ordering: controlled demo dataset/native backend verification needed. Local sort/filter regressions are already covered.

All verified changes in this checkpoint are QA documents, fixture preparation and screenshot evidence. Original theme/repository/storefront untouched. See QA_CATALOG_PROPOSAL.md for the broader bilingual catalog.

Preview https://s.salla.sa/themes/editor/draft-1112074893
