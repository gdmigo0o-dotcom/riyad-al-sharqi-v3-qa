# QA launch readiness — 2026-10-08

The theme has a verified local build and prior real QA preview evidence. It is **not yet cleared for publishing**. This document does not authorize activation or publication.

## Verified checkpoint

Private repository `gdmigo0o-dotcom/riyad-al-sharqi-v3-qa`, branch `main`. Remote and clean local checkpoint matched `d693480a5104b63bfd36c6737c3b655dedcce0ac` on resume. Remote QA_HANDOFF.md matched the local file exactly.

QA theme `1831698089`, demo store `981304510`, latest recorded unpublished draft `1112074893`:
https://s.salla.sa/themes/editor/draft-1112074893

These Salla identities/status were verified at the previous checkpoint. Current browser opens Salla login, so current remote theme status and draft rendering have not been independently reverified on this resume. No new preview, activation or store configuration was performed.

Only confirmed source correction on resume: QA `support_url` now points to the QA issues page instead of the original repository. No Twig, JavaScript, SCSS, image, font or visual asset change.

## Required before a publishing decision

| Gate | Remaining work | Verification |
| --- | --- | --- |
| Preview identity | Restore authenticated browser access to saved editor; verify QA development/unpublished state | Inspect theme 1831698089 and draft 1112074893, not original theme/draft |
| Final printing catalog | Supply products/categories/options, Arabic and English translations | Dynamic category labels, prices, inventory and product pages match owner data |
| Brand/content | Configure real store name, description, contacts and policies | English store content does not fall back to Arabic unintentionally |
| Final media | Supply original high-resolution logo, hero, category and promotion assets | Replace via settings; retain approved navy/gold layout; Arabic artwork branding in English reviewed by owner |
| Final destinations | Replace temporary #ras-products links | Hero, seven categories, guide and business CTA open intended real destinations |
| Native commerce | Test search/filter/pagination, login/OTP, wishlist persistence, cart updates, options/price and file acceptance | Real Salla backend in QA; no replacement mock commerce |
| Checkout | Verify shipping, tax, coupons, required options and test payment | Requires authorized test transaction; do not submit chargeable orders |
| Settings persistence | Save approved QA customization, reload preview | Images/text/links survive reload in both languages |
| Final responsive review | After real content/assets, inspect AR/EN desktop/tablet/mobile and representative product pages | No clipping, broken icons, menu overlap or horizontal overflow |
| Store maintenance | Owner decides maintenance status and translation for actual launch store | Current demo maintenance banner is backend content; do not change it automatically |
| Release approval | Review final evidence and recovery plan with owner | Separate explicit approval required before any publication/activation |

## Customization settings for owner content

Use `ras_logo`, `ras_brand_tagline`, `ras_hero_image`, `ras_hero_title`, `ras_hero_description`, `ras_hero_button`, `ras_hero_url`, `ras_home_categories`, `ras_guide_*`, `ras_business_*`, `ras_categories_title`, `ras_categories_description`, `ras_desktop_services`, and `ras_mobile_services`.

Text settings support multiple languages. Live product/category names belong to Salla data: do not hardcode translations over them. Reference asset switches are `ras_reference_assets` and `ras_reference_home`.

## Existing evidence, avoid unnecessary repetition

Prior live AR/EN desktop1660/mobile390 and English tablet768 passed overflow checks. Product mobile width390 passed with native options rendering. Screenshots remain in the local outputs directory listed in QA_HANDOFF.md. Fresh checks should focus on authenticated native commerce and changed real content, not repeating unchanged local layout fixtures.

Nine existing build warnings are non-blocking: Sass import migration and asset/entrypoint performance. Tailwind also reports redundant line-clamp plugin. Preserve approved appearance; optimize only with visual evidence and tests.

## Safe next steps

1. Authenticate browser with Salla; do not enter/store credentials in the repository or chat.
2. Open saved QA editor and verify identity/unpublished status. The QA support metadata correction is not assumed present in the old immutable draft; create a fresh QA preview only when needed after destination verification.
3. Test remaining native flows within demo QA, avoiding payment/order submission. Record any login or missing demo product-option limitation.
4. Configure final content only with authorization for the target store. User currently forbids live storefront changes.
5. Record exact evidence and remaining blockers in QA_HANDOFF.md. Only then present a publication proposal; do not execute it without explicit approval.

Recovery: retain verified source commit e52a843 and later QA commits. Recover into a new isolated checkout if required; never reset/force-push the original or activate an older theme automatically. Original theme 1407602712 and draft 44468750 remain outside this workflow.
