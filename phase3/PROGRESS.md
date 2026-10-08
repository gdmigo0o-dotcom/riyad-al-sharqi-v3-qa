# Phase 3 — unpublished catalog preparation

Checkpoint: 2026-10-08. Actual Salla products created: **0/5**. Categories created: **0**. No remote create/save request was submitted.

## Verified destination and blocker
Merchant dashboard authenticated as Demo Pro. Current store verified through store management: demo **981304510**, domain `dev-xygvn4fcrpdgoo5v`. Existing catalog contains 20 fashion products. Partners session separately requires OTP; merchant session is available.

Native physical-product creation (`/products/new`) displays `السعر *`; its price input was observed required, blank, and the inner Create Product button disabled. Entering the Business Cards name did not enable creation. No save-draft alternative was visible. This shared creation form applies to all five physical printing products; no unsupported API bypass or substitute product type was attempted.

Owner will configure prices manually. Pricing work is skipped; all prepared prices remain null. No zero or invented price entered. The category dialog has main/subcategory controls but no visible hidden/unpublished setting; creation was deferred because navigation visibility cannot be guaranteed. The unsaved form was left without submission.

| Prepared product | Result | Salla product ID |
| --- | --- | --- |
| بطاقات أعمال / Business Cards | Required-price creation blocker | Not created |
| فلايرات دعائية / Flyers | Same physical-product form blocker | Not created |
| ملصقات واستيكرات مخصصة / Custom Stickers | Same physical-product form blocker | Not created |
| بنرات إعلانية / Advertising Banners | Same physical-product form blocker | Not created |
| علب تغليف مخصصة / Custom Boxes | Same physical-product form blocker | Not created |

## Prepared category mapping and links
Four unique bilingual categories are in phase2/catalog.json: Commercial Printing (Business Cards/Flyers), Stickers & Labels, Banners & Signage, Packaging & Boxes. Actual category IDs and URLs remain unset until verified creation; no fabricated category links. Arabic/English descriptions, proposed specifications/options and clearly marked SVG placeholders remain prepared locally. No images uploaded; SVG acceptance remains unverified.

## Launch readiness
- Contact: demo support@salla.dev / 8001111210 and Salla social links are not approved business information. Owner must supply real contacts/address/support hours.
- Policies: approved shipping, returns/reprints, privacy, terms and artwork approval content/URLs missing. No legal/business facts invented.
- Payments: footer icons are not evidence of gateway readiness. Merchant configuration and authorized sandbox flow remain unverified; no payment/order initiated.
- Shipping: carriers, service regions, rates, pickup, weights/dimensions, oversized-banner handling and fulfillment times remain unverified.
- Navigation: map actual category URLs after creation and confirm visibility before any store-wide write.

## Next steps
1. Owner handles Salla-required prices manually, as already decided. Native creation cannot proceed with blank required price through the observed form. No pricing question is pending.
2. Verify a hidden category workflow or obtain explicit approval for category visibility before creation in the shared demo catalog.
3. Once native prerequisites are satisfied, create unpublished products with the prepared bilingual content, verified options and supported placeholder format. Verify publication status and IDs in dashboard before any storefront test.
4. Complete contact/policy/payment/shipping gates without publication or activation.

No theme source changed. Previous source checkpoint: 30/30 automated tests and production build passed, with nine non-blocking Sass/performance warnings. This phase validates five JSON preparations and null prices; it does not claim fresh commerce or backend tests. QA theme 1831698089 / draft 1112074893 remain unchanged; not freshly reverified through Partners because OTP is pending.
