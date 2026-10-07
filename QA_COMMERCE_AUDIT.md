# QA native commerce audit — 2026-10-08

Checkpoint d4aa00c; QA only. Editor draft1112074893 remains labeled development/unpublished. Salla Partners is separately signed out, so current theme1831698089 publication record was not independently reverified.

## Performed

- Native account icon opens the Salla login iframe: mobile/email/social choices. No phone/email submitted; no OTP sent.
- Guest wishlist click returns “Log in to use this feature”. Authenticated persistence remains untested.
- Native product1440511805 size option selected as 36-XS. Displayed price SAR174 (discounted from349); added to demo guest cart and selection persisted on cart page.
- Quantity increase attempted. Reloaded order summary showed 2 items / SAR348, while an early native quantity input read1. This hydration/state discrepancy needs a settled UI recheck before claiming full quantity-control pass; no confirmed theme bug was changed.
- Removed only the test cart line; reload confirmed “Your cart is empty” and badge0. No order/payment/checkout submitted.
- No native file-upload option exists on the inspected fashion product. Upload acceptance and pricing tiers remain unverified.
- Checkout button renders, but sandbox credentials/payment mode not independently established; checkout not opened/submitted.
- QA design-settings panel exposes ras_* multilingual text, images, category collection and CTA destinations. No setting saved: navigation used a generic theme-options route and iframe temporarily showed default fashion styling, so draft-only save isolation was not independently confirmed. Preserve all values until isolation verified.

## Content audit

Fashion categories: الفساتين, البلايز, التنانير, الجاكيتات; Arabic product names/options/descriptions remain in English. Store name is متجر تجريبي, contact/social/app links are Salla demo defaults, footer policy links are empty. Maintenance notice is Arabic in English. These are backend content, not theme translation keys.

Category and guide/quote CTAs default to #ras-products. Native category links point to demostore.salla.sa (same demo domain); preview can leave the draft host when following them. Do not replace dynamic routes with mock URLs. Printing reference artwork includes Arabic branding; owner must approve English artwork treatment.

## Critical next approvals/actions

1. Sign in to Salla Partners to verify theme1831698089 and draft-only customization isolation.
2. Provide/authorize a dedicated demo customer for OTP login and authenticated wishlist tests; no fabricated real contact information.
3. Approve a demo-only printing/upload fixture and sandbox checkout configuration. User forbids changing products/settings without approval, so none created.
4. Approve a reversible QA-draft customization persistence test after exact save destination is proven; do not touch store-wide or active theme settings.
5. Approve the separate bilingual catalog proposal and supply actual prices, turnaround, destinations, branding/contact and policy content before implementation.

No source bug confirmed; no source files modified. Last code tests remain30/30 and production build passes with9 warnings. Only evidence/documentation added; no redundant build for docs-only changes.

Evidence is in qa-evidence/commerce-2026-10-08/. Screenshots contain demo UI only, no credentials. QA preview: https://s.salla.sa/themes/editor/draft-1112074893
