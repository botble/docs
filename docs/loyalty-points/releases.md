# Release Notes

This page contains the release notes for Loyalty Points, detailing the changes and improvements in each version.

## Version 1.0.21 – December 2026

- Fixed Loyalty Points admin pages sending a signed-in store owner back to the login screen on Botble Ecommerce SaaS

## Version 1.0.20 – October 2026

- Added compatibility with Botble Ecommerce SaaS: the licence is managed once by the platform, stores no longer see licence screens, and scheduled tasks run for each store
- Fixed the product page loyalty box ignoring the Maximum redeemable points setting

## Version 1.0.19 – September 2026

- Added bonus earning rules and redemption limits to the customer dashboard
- Improved translations for all 41 languages

## Version 1.0.18 – August 2026

- Fixed printed loyalty card QR codes stopping working after about two months

## Version 1.0.17 – July 2026

- Fixed the customer loyalty card rendering Bengali, Hindi, Thai, Arabic, and CJK labels as empty boxes by selecting a font that covers the active language

## Version 1.0.16 – July 2026

- Fixed the redeem-points boxes on the checkout turning unreadable on hover on dark themes - they now keep a solid light background.
- Fixed the 'Look up' button hover, which was invisible on light themes and had no effect on dark themes - it now stays readable on both.

## Version 1.0.15 – July 2026

- Fixed the loyalty box border color so it now applies on the Default, Minimal, Compact and Banner styles.
- Fixed the checkout 'Look up' button that was invisible on light themes - it now stays readable on both light and dark themes.

## Version 1.0.14 – July 2026

- Fixed loyalty info box background, text and icon colors not applying on all box styles
- Fixed the checkout Look up button color so it follows your theme color

## Version 1.0.13 – June 2026

- Added points redemption discount support for marketplace checkout
- Improved checkout summary refresh with better mobile and contrast styling
- Fixed loyalty info box to respect color settings across all styles
- Fixed marketplace checkout error and double points redemption
- Fixed a database error during upgrade for missing customer data

## Version 1.0.12 – May 2026

- Fixed loyalty discount not being applied to the amount sent to the payment gateway (e.g. PayPal) on multi-vendor (marketplace) checkouts

## Version 1.0.11 – May 2026

- Fixed a 500 error at checkout when redeeming loyalty points on multi-vendor (marketplace) stores
- Fixed loyalty points being deducted more than once when a multi-vendor order was split across several sellers

## Version 1.0.10 – May 2026

- Fixed a 500 error when redeeming points at checkout on sites where an earlier database update had not fully applied

## Version 1.0.9 – May 2026

- Fixed redemption not recorded for redirect-based payment gateways (Stripe, PayPal, Razorpay, Mollie, ...)
- Added idempotency guard so retried payment webhooks cannot double-deduct customer balance
- Cleared stale redemption intent when buyer cancels the loyalty discount on a payment retry

## Version 1.0.8 – May 2026

- Added product info box customization (colors and sizing)
- Fixed misleading exchange-rate divisor in the redemption formula
- Fixed error when duplicating an order with redeemed points
- Fixed ambiguous column error when sorting admin tables with joined relationships

## Version 1.0.7 – March 2026

- Upgraded to Laravel 13
- Improved caching and database performance
- Improved overall stability and compatibility

## Version 1.0.6 – January 2026

- Fixed maximum redemption percentage validation
- Fixed points updating dynamically on product variation change
- Fixed points not being earned on order completion and product reviews
- Fixed permissions
- Added more product info box styles
- Added member verification page
- Added email notifications
- Added option to customize loyalty points URL prefix
- Added missing translations
- Added option to manually adjust points
- Improved settings page
- Improved UI

## Version 1.0.5 – December 2025

- Fixed points not earned when order status changed to completed via bulk actions
- Fixed points not earned when customers leave product reviews from frontend
- Fixed point reversal deducting from wrong customer on guest orders
- Fixed review points not reversed when reviews are unpublished or deleted
- Fixed UUID compatibility for customer ID parameters
- Added manual point adjustment option for administrators
- Added Review model observer for older ecommerce version compatibility
- Added support for bulk order status changes
- Improved duplicate prevention for text and photo reviews
- Corrected permissions and translations
- Added badge images for loyalty levels

## Version 1.0.0 – December 2025

### Initial Release

First release of Loyalty Points - a comprehensive loyalty program and rewards system for Botble E-commerce.

**Key Features:**
- Points earning from purchases
- Points redemption for discounts at checkout
- Member levels with earning multipliers
- Bonus points for activities (registration, reviews, referrals, birthdays)
- Points expiry management
- Customer dashboard with points history
- Admin reports and analytics
- Multi-language support (30+ languages)
