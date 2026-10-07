# Proposed Saudi printing catalog / هيكل مقترح لكتالوج الطباعة

Proposal only. No store products, categories, pricing, settings or policies have been changed.

| Arabic category | English category | Proposed products / المنتجات |
| --- | --- | --- |
| بطاقات الأعمال | Business Cards | بطاقات قياسية / Standard; فاخرة / Premium; بطاقات QR / QR Cards |
| الفلايرات والبروشورات | Flyers & Brochures | فلايرات A5/A6 / A5/A6 Flyers; مطويات ثنائية وثلاثية / Bi-fold & Tri-fold Brochures |
| الملصقات والاستيكرات | Stickers & Labels | ورقية / Paper; شفافة / Clear; فينيل / Vinyl; قص حسب الشكل / Die-cut |
| البنرات واللوحات | Banners & Signage | بنرات / Banners; رول أب / Roll-ups; لوحات فوم / Foam Boards |
| التغليف والعلب | Packaging & Boxes | علب منتجات / Product Boxes; أكياس ورقية / Paper Bags; أكمام تغليف / Packaging Sleeves |
| الهدايا الدعائية | Promotional Gifts | أكواب / Mugs; أقلام / Pens; دفاتر / Notebooks; حقائب / Tote Bags |
| الطباعة المخصصة | Custom Printing | طلب مخصص / Custom Quote; مطبوعات مكتبية / Office Printing; قص وحفر / Cutting & Engraving |

## Native product configuration

Use Salla native products and categories with Arabic/English titles and descriptions. Do not put a fake catalog in Twig.

Common options: quantity / الكمية, dimensions / المقاس, material / الخامة, sides / أوجه الطباعة, finishing / التشطيب, artwork upload / رفع ملف التصميم, design service / خدمة التصميم. Define allowed combinations and SKU/stock logic with the owner before creating products.

Specific options: card stock/lamination/foil; flyer size/folds; label shape/adhesive; banner dimensions/eyelets; packaging dimensions/print coverage; gift print method/position. Arbitrary dimensions and custom work should use a quote flow unless native configured pricing covers them.

Owner must approve price matrices, minimum quantities, VAT treatment, turnaround, delivery, proof approval and reprint policy. No prices or legal policy claims are invented here.

## Content and destinations

Navigation: الرئيسية / Home; المنتجات / Products; تجهيز ملفات الطباعة / Artwork Guide; حلول الشركات / Business Solutions; طلب عرض سعر / Request a Quote; تواصل معنا / Contact.

Policy pages to draft for owner review: الشحن والتوصيل / Shipping & Delivery; الاستبدال والاسترجاع / Returns & Reprints; الخصوصية / Privacy; الشروط / Terms; اعتماد التصميم / Artwork Approval; الأسئلة الشائعة / FAQ. Final policy text needs business/legal review.

Replace temporary #ras-products category/promo links with actual approved category/page/quote URLs through customization. Configure real bilingual brand/contact data. Retain the navy/gold design.

## Proposed safe QA test fixture (requires approval)

Create a demo-only printing product with quantity tiers and a native file-upload option. Use a clearly synthetic non-personal PDF artwork, verify accepted/rejected type and size, required-option validation, pricing and cart attachment persistence. Do not add it to the live store or perform a chargeable checkout.
