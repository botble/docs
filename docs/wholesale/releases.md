# Release Notes

## Version 1.0.20 (December 2026)

- Added the wholesale account status card to the customer overview page
- Fixed status, group and discount badges being unreadable on the customer wholesale pages in some themes

## Version 1.0.19 (December 2026)

- Added an option to show prices and allow orders only for approved wholesale customers, with a "Log in to view prices" notice for everyone else
- Removed the unused "Show Wholesale Prices to Guests" setting
- The new option needs a theme update that includes the latest Ecommerce core: Amerce 1.0.12 now, other themes in their next update

## Version 1.0.18 (November 2026)

- Improved cart totals for tax-inclusive prices and product options

## Version 1.0.17 (October 2026)

- Added support for Ecommerce SaaS 1.0.2+: license the plugin once from the Operator console, and each store turns it on from its Apps screen
- License settings are now only visible to super admins
- Database migrations can now be safely re-run when the plugin is activated again
- Activating, deactivating or removing the plugin no longer clears the entire application cache

## Version 1.0.16 (July 2026)

- Fixed wholesale and tiered prices being calculated incorrectly for products priced in a currency other than the store default currency

## Version 1.0.14 (July 2026)

- Fixed an error that occurred when adding a product with custom options to the cart while wholesale pricing was active

## Version 1.0.13 (June 2026)

- Wholesale pricing box now displays automatically on product pages, even on themes that do not include the product page hook - no theme edit required
- Added an "Automatically display pricing box" setting to turn the automatic display on or off

## Version 1.0.11 (June 2026)

- Improved overall stability and performance

## Version 1.0.10 (March 2026)

- Improved compatibility with the latest Botble CMS and Ecommerce plugin updates
- Improved caching and database performance
- Improved overall stability and security

## Version 1.0.9 (March 2026)

- Added scope support to wholesale pricing rules (product, category, and global levels)
- Added vendor dashboard wholesale features with store-scoped pricing rules
- Improved pricing rule form UX and enum badge rendering
- Improved wholesale pricing table layout on mobile devices
- Improved currency symbol to use ecommerce settings instead of hardcoded dollar sign
- Fixed wholesale group percentage discount being applied as a fixed amount instead of a percentage
- Fixed wholesale order total not recalculated when cart already has wholesale prices
- Fixed product visibility type not persisting after save
- Fixed wholesale price calculation for logged-in customers

## Version 1.0.6 (February 2026)

- Added vendor wholesale products listing page with route, controller, and view in marketplace vendor dashboard
- Added store-scoped pricing rules to isolate vendor and admin wholesale data
- Added vendor dashboard menu item and wholesale settings seeder for vendor dashboard
- Fixed wholesale order total not recalculated when cart already has wholesale prices in marketplace checkout flow
- Fixed order amount inconsistency when subtotal already reflects wholesale price but total remains at retail price
- Fixed invoice amounts not updated when only order amount was inconsistent
- Improved wholesale price calculation and display

## Version 1.0.4 (February 2026)

- Added confirmation dialogs for approving (with group selection) and rejecting (with reason) wholesale applications in admin
- Added "Enable Wholesale in Vendor Dashboard" setting to allow marketplace vendors to manage wholesale pricing
- Added helper text and placeholder hints to wholesale registration form fields for better applicant guidance
- Added translations for wholesale frontend, cart, and registration strings across 40+ languages
- Improved wholesale badge styling on order confirmation page with per-product display and responsive layout
- Improved wholesale price table display with better pricing script and route handling
- Fixed wholesale price calculation not accounting for product option surcharges (fixed and percentage) in cart and order placement
- Fixed wholesale pricing visibility for guest users
- Fixed wholesale page in customer dashboard
- Fixed wholesale application approve/reject flow in admin panel

## Version 1.0.0 (January 2026)

Initial release.

### Features

- **Customer Groups** - Create unlimited groups with percentage or fixed amount discounts, minimum order requirements, and priority-based resolution
- **Tiered Pricing Rules** - Quantity-based pricing tiers per product with three discount types (Percentage, Fixed Amount, Fixed Price)
- **Product MOQ** - Minimum order quantities and quantity increments per product
- **Product Visibility** - Control product visibility (Public, Wholesale Only, Specific Groups)
- **Wholesale Registration** - Customer application form with admin approval workflow
- **Pricing Table Display** - Automatic pricing table on product pages with four visual styles (Modern, Minimal, Classic, Elegant)
- **Customer Portal** - Wholesale dashboard, company profile editing, reapplication after rejection
- **Settings** - Global enable/disable, approval toggle, guest pricing, multiple groups, discount resolution strategy, display customization
- **Permissions** - 12 granular permissions for role-based access control
- **Integration** - Works with Botble e-commerce cart, checkout, multi-store, and multi-currency
