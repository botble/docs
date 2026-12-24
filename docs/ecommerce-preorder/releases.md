# Release Notes

## Version 1.0.5 (December 2026)

- Added the linked pre-order on the payment detail page in the admin
- Improved pre-order payment steps to offer only the COD and bank transfer methods you have enabled
- Fixed pre-order payments being confirmed without a matching completed payment (security patch)
- Fixed COD and bank transfer confirming a pre-order payment before staff received the money
- Fixed the Disable COD for pre-order carts option not applying to pre-order payment steps

## Version 1.0.4 (July 2026)

- Added **Disable Cash on Delivery for pre-order carts** setting
- Order views show the full product price for deposit pre-orders
- Fixed the add-to-cart button not switching to the pre-order label on Nest and other themes

## Version 1.0.3 (June 2026)

- Improved compatibility with the latest Botble CMS and Ecommerce plugin updates
- Improved overall stability and performance

## Version 1.0.1 (May 2026)

- Added license activation to the preorder settings page
- Added full product price display in order views for deposit pre-orders
- Improved deposit payment handling and vendor dashboard UI (Tabler consistency)
- Fixed Undefined array key 'preorder_prepayment' in HookServiceProvider
- Fixed migrations to be idempotent across plugin activate/deactivate cycles
- Fixed save error when creating a preorder product

## Version 1.0.0 (March 2026)

Initial release.

### Features

- **Preorder Products** — Configure preorder pricing per product with three strategies (Full Price, Deposit Percentage, Deposit Fixed)
- **Order Lifecycle** — 9-stage order tracking (Requested → Accepted → Prepayment → Final Pre-Order → Shipping → Delivered + Cancelled/Refunded)
- **Two-Stage Payment** — Deposit collection at checkout, balance payment when product ships. Supports COD, bank transfer, Stripe, PayPal
- **Preorder Discounts** — Exclusive percentage or fixed amount discounts for preorder customers
- **Stock Control** — Stock limits and minimum purchase quantities per product
- **Customer Dashboard** — Self-service preorder management with payment, cancellation, and refund request
- **Vendor Support** — Vendor preorder management when Marketplace plugin is active
- **Auto-Expiration** — Daily command disables preorder products past their availability date
- **Display Options** — Configurable badge color and 4 display styles (Minimal, Banner, Inline, Detailed)
- **Mixed Cart** — Configurable setting to allow or deny mixing regular and preorder items
- **Admin Dashboard** — Aggregated statistics, status breakdown, and sales data
- **Permissions** — 9 granular permissions for role-based access control
- **Multi-language** — Translations for 42+ locales
