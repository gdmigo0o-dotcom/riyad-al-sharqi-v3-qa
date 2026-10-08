# Phase 2 launch preparation — approvals

Five products prepared locally: Business Cards / بطاقات أعمال; Flyers / فلايرات دعائية; Stickers / ملصقات واستيكرات مخصصة; Banners / بنرات إعلانية; Custom Boxes / علب تغليف مخصصة.

Each product has Arabic/English descriptions, category names and proposed native product options. All prices and adjustments are null. Placeholder SVGs are clearly marked in Arabic and English. No existing approved theme image is replaced. Product drafts are preparation data, not Salla API payloads. SVGs may require PNG/JPEG conversion if the destination uploader does not accept SVG; verify before transfer.

## Concise owner decisions needed

1. **Owner decision (Phase 3):** skip all pricing work. Owner will configure prices manually in Salla; no further price approval request. Prices and option adjustments remain null. Confirm only production specifications, quantities, materials/dimensions and fulfillment details before launch. Salla’s observed physical-product creation form requires a price; see phase3/PROGRESS.md.
2. **Destination:** Phase 3 authorizes unpublished creation in the correct account. Merchant demo store 981304510 was verified. No products/categories created: required-price form blocks products; category dialog exposes no hidden/unpublished control. Live catalog transfer remains separately gated.
3. **Payments/shipping:** confirm payment gateway accounts/methods and sandbox access, shipping areas/carriers/rates/oversize handling, pickup and fulfillment times. Authorize no-charge sandbox transaction only after sandbox isolation verified.
4. **Policies/contact:** supply business phone/email/address/social links and approve shipping, returns/reprints, privacy, terms and artwork approval pages. Current demo/Salla contacts are not launch-ready.
5. **Release:** approve final native QA evidence and a specific publication/activation action later. No publication or live setting change is authorized by this preparation.

Deadline has not been specified as a date/time in this task; preparation prioritizes critical launch gates without assuming a deadline.

## Payment, shipping, policy and contact audit

| Area | Verified evidence | Missing / blocker |
| --- | --- | --- |
| Payments | Native cart/options render; guest cart174→348 persists. Demo footer shows bank/COD icons | Merchant payment settings, gateway readiness, settlement, test-mode proof and charge-free checkout have not been verified. Icons are not operational proof |
| Shipping | Theme supports native Salla checkout; no replacement checkout | Regions, rates, carriers, pickup, dimensions/weights, oversized banners and delivery times not supplied or verified |
| Policies | Footer Important links empty in saved demo preview | Owner-approved shipping, returns/reprints, privacy, terms and artwork approval pages; policy URLs need wiring |
| Contact | Demo uses8001111210, support@salla.dev, SallaDev Telegram, Salla social/app URLs | Real business identity, contacts and support hours; replace only after approved destination/content |
| Branding | Approved navy/gold layout and reference artwork retained | Demo store name and Arabic image branding remain; final high-resolution product images and English artwork treatment require owner input |
| Catalog/localization | Theme headings/CTA translated; live fashion catalog remains Arabic | Five product drafts ready but not uploaded; category/product/option translations and actual links must be configured in Salla |

These configuration gaps are launch-critical. No theme source defect confirmed in this preparation. Last source tests30/30 and production build passed with9 non-blocking Sass/performance warnings. No source changes in Phase2; schema/content validation performed instead of repeating unchanged production build.

## Fast execution order after approval

1. Verify destination/isolation, create unpublished native products/categories, configure approved prices/options/uploads, keep them unavailable to live customers.
2. Test price matrix, required artwork, upload restrictions, guest/authenticated cart and option persistence in AR/EN/mobile.
3. Validate payment/shipping/contact/policy configuration and sandbox checkout without real orders/payments.
4. Wire final navigation/category/guide/quote URLs through customization; verify draft-only save/reopen.
5. Present final release evidence and recovery plan for separate publication approval.
