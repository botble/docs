---
title: Release Notes
description: Version history and feature releases.
---

# Release Notes

## Version 1.0.4 - December 2026

- Upgraded Laravel, Stripe, Mollie and other third-party libraries to their latest versions
- Added an option to keep cancelled stores instead of deleting their data automatically
- Added catalog mode that hides all product prices and the cart
- Added request limits to order tracking, digital downloads, payment proof and coupon lookups
- Improved security of digital product download links
- Improved Plugins pages with status counts, grid/list view, loading placeholders and dark mode fixes
- Improved license activation form with clear steps for each purchase channel
- Improved PHP 8.5 and 8.6 compatibility of the installer and admin panel
- Improved page speed on multilingual sites with large menus
- Improved dashboard reliability when Google Analytics responds slowly
- Fixed each store not loading its own theme and losing the fonts chosen in Theme options
- Fixed stores on trial, suspended or cancelled not being able to pay for their current plan
- Fixed the Billing page offering other payment methods to stores already paying by Stripe
- Fixed product videos not showing in every Amerce gallery layout
- Fixed refused Paystack plan payments being recorded as paid
- Fixed the example Caddy config on Caddy 2.8+ and SSL not issuing for store domains
- Fixed store owners being sent to the login page on Loyalty Points and E-Wallet pages
- Fixed customer accounts staying signed in on other devices after a password change
- Fixed items sometimes dropping from the cart when adding products quickly, and sped up large carts
- Fixed Stripe cards that need 3-D Secure being declined in API Charge mode
- Fixed Stripe payment details not showing the card and refunds in the admin
- Fixed Razorpay orders saving a shipping address without a name
- Fixed an invoice error for failed or refunded payments
- Fixed the top products dashboard widget crashing when a product was deleted
- Fixed emails being sent in the admin dashboard language instead of the chosen email language
- Fixed emails showing "Your App" instead of the website name
- Fixed installer success and error messages, and expired installer sessions
- Fixed multi-checkbox theme options that could not be cleared
- Fixed dashboard chart dates for ranges longer than one year
- Fixed IndexNow errors on sites without an IndexNow API key
- Fixed missing Vietnamese translations
- Fixed reinstalling the Testimonial plugin failing when its data was kept
- Fixed security issues in media uploads, SEO meta tags and shortcode embeds (security patch)
- Fixed vendor and customer marketplace emails being sent in the admin's language
- Fixed blocked stores reverting to Published on edit, and vendors locked out after saving
- Fixed deleting a store leaving its documents and media files behind
- Fixed clearing the cache deleting vendor verification documents
- Fixed an error when activating Marketplace before the Payment plugin
- Thanks to security researcher Arya Portal for responsibly reporting the digital download and customer account issues fixed in this release

## Version 1.0.3 - November 2026

- Added per-store email template editing and a Google Analytics (GA4) setting
- Added landing page themes for the marketing site, including the new Norio theme
- Added real demo images to new preset stores
- Added Buy on External Store button and external product fields in import/export
- Added newsletter CTA countdown, footer styles 5-9 and descriptions on category pages
- Added theme option to turn off the sticky shop toolbar
- Added hybrid subscription + commission mode and a public vendor plans page
- Added Google Maps link to vendor store address and a searchable store owner selector
- Added FAQ bulk status change and new shortcode preview images
- Improved operator console with grouped sidebar, a sectioned landing editor and clearer system updates
- Improved server checks and new store setup on servers with custom mail and memory settings
- Improved store emails: order confirmations and SMTP settings from .env
- Improved licence status and store signup error handling
- Improved checkout: totals, shipping, Buy Now, product options and duplicate order protection
- Improved Razorpay and Stripe payment accuracy and payment result messages
- Improved promotion prices, coupon usage, license code emails and email templates
- Improved theme widgets, footer, parallax banner, product groups and mobile layout
- Improved store web font loading
- Improved security of vendor access to admin tables
- Improved system updates, email subject placeholders and older browser support

## Version 1.0.2 - October 2026

### Added

- **Console → System update** — install a release from the browser. Runs the download / extract / central-migration / publish steps plus `tenancy:activate-plugins`, every store database (`tenancy:migrate-tenants`), theme assets and `queue:restart`. See [Upgrade guide](./upgrade.md)
- **Add-on plugin contract** — POS Pro, Affiliate Pro, E-Wallet, Loyalty Points, Live Chat and SMS Gateways now behave per store; add-on scheduled tasks run per store through `tenancy:schedule`. See [Add-ons](./addons-overview.md)
- **Console → Add-ons** — installed add-ons with version and licence status; activate or deactivate each add-on's licence once for every store
- **Pay a plan through PayPal, Razorpay, Paystack or Mollie** — plan orders can be paid through a Botble payment gateway and are approved automatically once the payment is verified; `order.*` webhooks carry a `gateway` field. See [Payment gateways](./payment-gateways.md)
- **Console → Plan billing gateways** — enable each gateway for plan payments and enter its keys
- **Pay with a gateway on the Billing screen** — a *Pay with …* button per enabled gateway

### Changed

- `tenancy:migrate-tenants` exits non-zero when a store is `PARTIAL` (unresolved migrations), not only when it is `FAILED`

### Fixed

- Store payments through Mollie, Razorpay, SSLCommerz and Stripe / Paystack webhooks now identify the store instead of running against the central database
- Paystack accepted an abandoned or failed transaction as paid; checkout amounts with cents are rounded instead of truncated
- Spanish and Korean operator strings for "stores"

## Version 1.0.1 - September 2026

### Added

- **Brand image uploads** — the operator console's Landing page takes an uploaded logo, favicon and social-sharing image (PNG, JPG, WebP or GIF up to 2 MB; ICO for the favicon), stored like any other upload. Pasting a URL still works. See [Marketing site](./usage-marketing-site.md#landing-page)
- **More editable landing copy** — hero badge labels, the "What you get" and "What you can sell" section headings, and all nine "What you can sell" cards, per language
- **Legal pages** — seven editable templates (terms, privacy, cookies, imprint, refunds, DPA, acceptable use) filled from a new **Legal & cookies** screen with your company details
- **Cookie consent (GDPR / ePrivacy)** — Accept all / Reject all / Customise with per-category toggles, scripts that load only after consent, Google Consent Mode v2 and an exportable consent log
- **Signup consent** — a required Terms agreement and an optional marketing opt-in, recorded on the store
- **Design previews** — screenshots for all 20 storefront designs in the signup picker and on the landing page
- **`tenancy:operator-password`** — reset a forgotten operator console password from the shell. See [Artisan commands](./commands.md#tenancy-operator-password)
- **Preflight** — warns when uploaded images cannot be reached over the web

### Improved

- **Signup security** — the email verification step can no longer be skipped, and the verification link only launches the store after you confirm it
- **Operator sessions** — changing an operator's password signs out that operator's other browsers
- **Footer** — Product, Company and Legal link columns
- Recovery when Google Fonts fail to download

### Fixed

- Stores on a free (0-priced) plan being marked past due after the first billing period
- Marketing pages breaking after `php artisan route:cache`
- Cookie notice reappearing after rejecting cookies
- Phone country list closing after a tap on touch devices
- Media library root folder listing files from other folders
- Image width and height detection in page content
- Vietnamese labels for the landing page hero fields

## Version 1.0.0 - September 2026

Initial release of Ecommerce SaaS — a multi-tenant platform built on Botble CMS.

### Features

- **Database-per-tenant isolation** — each store gets its own MySQL database; cache, filesystem, mail and settings are re-bootstrapped per tenant so nothing leaks between stores
- **Self-serve provisioning** — public signup imports a chosen theme's demo preset into a fresh database, usually within a minute
- **Plans and quotas** — define subscription tiers with limits on products, storage, staff users, custom domains and app/theme access (orders per month are tracked, not capped); pricing and limits are frozen at purchase
- **Billing integration** — Stripe Checkout and Billing Portal via Laravel Cashier, or bank transfer for platforms with no Stripe
- **Custom domains** — store owners attach their own domain, verified over DNS
- **Apps and themes catalog** — control which apps and themes each plan includes; store owners toggle them on and off per store
- **Control-plane REST API** — versioned API at `/api/platform/v1` for managing stores, subscriptions, domains, apps and webhooks
- **Webhooks** — 27 signed outbound events plus test delivery, tracking store lifecycle, subscriptions, domains, apps and orders
- **Multi-language** — 43 locales (English included) for operator, store owner and shopper interfaces; every string is translatable
- **Theme presets** — one bundled theme (Amerce) with 20 homepage presets; any Botble-published ecommerce theme can be added
- **Operator console** — dedicated admin panel for managing stores, plans, subscriptions, coupons, operators, API keys and webhooks
- **Store impersonation** — operators can enter a store as an admin with a 60-second single-use token, audited for compliance
- **Upstream patches** — Botble core changes are additive and documented one by one, so a core upgrade carries them along
- **183 tables per tenant** — optimized schema for store isolation and performance at scale
