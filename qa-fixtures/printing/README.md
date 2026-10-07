# Local isolated printing test preparation

Not loaded into the storefront and not an API import payload. No product/store setting has been changed. Test amounts are arbitrary verification values, not proposed retail prices.

Use product-blueprint.json to configure native Salla options only in a separately verified disposable demo store or hidden test product with independently proven isolation. Existing demo981304510 shares catalog with its active storefront; do not create this fixture there automatically.

Synthetic PNG contains no personal data. Unsupported TXT is a negative upload case. Acceptance/type/size controls must be verified against actual native Salla support; desired restrictions are not assumed implemented.

Required next approval: create/use a separate disposable Salla demo environment, create this unpublished printing fixture there, and connect the existing QA theme for preview without activation. Verify destination IDs before writing. Do not import into live/original stores.

Then verify required-option validation, configured option price matrix, native upload acceptance/rejection, attachment persistence, cart quantity increase/decrease/reload, Arabic/English/mobile. Delete only the test cart line after verification; do not submit an order. Sandbox checkout requires separately verified no-charge mode and explicit authorization.
