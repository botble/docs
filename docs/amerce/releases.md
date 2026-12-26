# Release Notes

This page contains the release notes for Amerce, detailing the changes and improvements in each version.

## Version 1.0.14 - December 2026

- Added linking a guest order to a customer account from the admin order page
- Improved refunds and late payments for Stripe, PayPal, Mollie, Paystack, Razorpay and SSLCommerz
- Improved protection of paid orders when an old checkout tab is left open
- Improved vendor payouts so that one whose answer was lost is never paid twice
- Improved the Chinese translation of the theme
- Replaced the Isotope library with our own filter grid
- Updated the Size Guide plugin with translated table headers on product pages
- Fixed tax by address, expired coupons, shipping fees and backorder stock at checkout
- Fixed page sections losing their layout and switches when edited
- Fixed contact and store pages under a translated slug, and the two blog page templates
- Fixed the transparent header of the home page in other languages, and home links losing the language
- Fixed the captcha in the sign-in popups, and the register form showing while registration is off
- Fixed security issues in the public store API, vendor returns, PayPal payouts and hidden product prices (security patch)

## Version 1.0.13 - December 2026

- Added request limits to order tracking, digital downloads, payment proof and coupon lookups
- Improved security of digital product download links
- Fixed customer accounts staying signed in on other devices after a password change
- Fixed the top products dashboard widget crashing when a product was deleted
- Thanks to security researcher Arya Portal for responsibly reporting the digital download and customer account issues fixed in this release

## Version 1.0.12 - December 2026

- Improved catalog mode to hide every product price, cart button and checkout page, and added support for the Wholesale plugin's prices for approved wholesale customers only
- Added clearer license activation help for CodeCanyon, Botble Marketplace and other buyers
- Improved Plugins pages with a refreshed layout and loading placeholders
- Improved Stripe payments with 3-D Secure support in API Charge mode
- Improved Mollie refund status updates
- Improved speed of language routes, email settings and form validation
- Improved PHP 8.5 and 8.6 compatibility of the installer and admin panel
- Fixed product videos not showing in the Right Thumbnail, Bottom Thumbnail and Stacked gallery layouts
- Fixed product videos without a thumbnail showing a placeholder instead of their first frame
- Fixed products missing from the cart when several are added quickly
- Fixed invoice status not matching the order's payment status
- Fixed Razorpay orders saving a shipping address without a name
- Fixed vendor store saves locking vendor accounts, and deleted stores leaving documents and media behind
- Fixed emails being sent in the admin's language instead of the recipient's language
- Fixed installer success and error messages, and expired installer sessions
- Fixed clearing multi-choice theme options
- Fixed Google Analytics widgets hanging when Google responds slowly
- Fixed IndexNow errors on sites without an IndexNow API key
- Fixed security issues in media uploads, SEO meta tags and shortcode embeds (security patch)

## Version 1.0.11 - November 2026

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added hybrid subscription + commission mode for vendors
- Added public vendor subscription plans page and shortcode
- Added external product fields to product import/export
- Added theme options for the sticky shop toolbar and the Ask A Question link
- Added tax details under product prices and per-item tax in the cart
- Added media library picker for footer payment icons
- Added Pay Again option so customers can retry a failed online payment
- Added page cache support for shop and vendor store pages
- Added option to show the included tax on tax-inclusive product prices
- Added dashboard widgets for recent orders, top products, pending withdrawals and new vendors
- Added Stripe Connect for regular customers and PayPal Payout status tracking
- Added visual preview pickers for product gallery style and video position
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Added color options and new preview styles for the cookie consent banner
- Added redesigned analytics widgets for pages, browsers and referrers
- Improved searchable store owner selector in the admin store form
- Improved product pages and checkout: sale badges, options, upsell bundles and Buy Now
- Improved checkout validation and protection against duplicate orders
- Improved email templates, digital product license emails and price formatting
- Improved page speed with optimized image loading and menu caching
- Improved cart, mobile layout, sticky bars and loading indicators
- Improved vendor store pages: contact icons, list view and banner layout
- Improved payment methods page with status badges, sorting and a default method
- Improved checkout and order processing speed
- Improved Razorpay, Stripe, PayPal, Paystack and SSLCommerz payment verification and refunds
- Improved accuracy of taxes, coupons, flash sales and stock at checkout
- Improved security of checkout, cart, customer accounts, orders and the vendor panel
- Improved product imports, invoices and product data for Google Search
- Improved accuracy of vendor earnings, commissions, withdrawals and payouts
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables, activity logs and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds, social sharing tags and visitor view counts
- Fixed Load more and infinite scroll, and login pages when a child theme is active
- Fixed a privilege escalation issue in user management (security patch)

## Version 1.0.10 - September 30, 2026

### New Features

- **Tabs layout for the Products block**: pick it in the UI block picker, with editable tab labels, sources, categories and an optional left banner. A Tabs block without labels now defaults to New / Popular / Sale.
- **Split layout for the Newsletter CTA block**: text, heading and signup form on the left, cover image on the right, stacking on mobile.
- **Optional countdown on the split Newsletter CTA**: set a target date and a countdown appears above the heading.
- **Without Layout page template** is now available for pages, with its content centered.
- **New checkout filters** (`ecommerce_checkout_order_total`, `ecommerce_order_amount`, `ecommerce_shipping_data`) so plugins can adjust checkout totals and shipping data, including per-vendor totals.

### Bug Fixes

- Fixed the sticky desktop header not reappearing when scrolling back up.
- Fixed the vendor store logo showing as an empty circle until it loaded, by loading it immediately.
- Fixed flash sale and promotion prices not showing on product cards (no strikethrough price) while the cart already applied the discount.
- Fixed the selected shipping method not being saved when switching providers at checkout, including on vendor orders.
- Fixed the Product groups block not reading the groups saved in the admin.
- Fixed the FAQ section making the homepage overflow on mobile, which also hid the mobile bottom bar.
- Fixed the external store link in the sticky add-to-cart bar showing an "added to cart" message.
- Fixed the topbar social icons in the style 3 topbar being cramped together with no spacing.

## Version 1.0.9 - September 6, 2026

### New Features

- **External products**: A product can be marked as sold on an external store and given its own link. Its cards, quick shop, cross-sell blocks, wishlist and the product page all show **Buy on External Store** in place of the cart button. In catalog mode (shopping cart disabled) any product with an external URL links out automatically.
- **Bulk delete for menu items**, translated into all languages.
- **Prefill the login email from a link**, for password-reset and invitation flows.
- **New filters** to customize the `robots.txt` and custom CSS file paths.
- **Many new icons** added to the icon library.

### Improvements

- Faster pages overall, including one repeated database lookup removed from every request.
- Language flag images are no longer inlined at full size.
- Forms skip server-side validation checks that could never fail.

### Bug Fixes

- Fixed the most expensive product disappearing from the shop grid when prices include tax.
- Fixed shop pagination and the result count not matching the active filters.
- Fixed category pages leaking category IDs into pagination and filter links.
- Fixed empty price values appearing in filter and pagination links.
- Fixed the product video field missing from the product form.
- Fixed the vendor store address not linking to Google Maps.
- Fixed the sticky add-to-cart bar showing when the cart is disabled.
- Fixed the parallax banner ignoring its height setting on the full width layout.
- Fixed the widget tabs quantity not being saved, and widget rows being ignored in the payment methods, sidebar bullets and blog about me widgets.
- Fixed footer columns still showing demo links when their widget area is emptied.
- Fixed icons disappearing on the account settings page cards.
- Fixed memory exhaustion when processing very large images in the media manager.
- Fixed public page caching for visitors with a session, cookies, or flash messages.
- Fixed front-end forms containing a field named `language` returning a 404 error.
- Fixed `robots.txt` and other root files being redirected to a language prefix.
- Fixed the blog categories widget counting unpublished posts.
- Fixed the dial code being duplicated in phone number fields, and phone fields when several forms appear on the same page.
- Fixed contact messages not being marked as read when opened.
- Fixed plugin cards not displaying correctly in dark mode.
- Fixed sub-folder installations writing an incorrect site URL setting.

## Version 1.0.8 - August 7, 2026

### New Features

- **AI crawler policy**: New setting that writes the matching rules into `robots.txt`.
- **Public cache headers**: New setting so a CDN or proxy can serve guest pages.
- **Centered cookie consent popup**: A new centered popup style for the cookie consent banner.
- **Anchor links on blog headings**: Optional permalink anchors on blog post headings.
- **Persian (Farsi) translations** added, and the Japanese translation completed.

### Improvements

- Faster page loads - cached font styles are now linked instead of repeated on every page.
- Faster menu rendering on deeply nested menus.
- Better blog post structured data and article meta tags.

### Bug Fixes

- Fixed product tab blocks disappearing when the first tab has no products.
- Fixed out-of-stock products not sorting last in product tabs and imported catalogs.
- Fixed the Insert button being unreachable in the media library on short screens.
- Fixed line breaks being removed inside `script`, `pre` and `textarea` blocks when minifying HTML.

## Version 1.0.7 - July 28, 2026

### New Features

- **Footer menu widget** that can reuse an existing menu built under Appearance → Menus.
- **Filter products by star rating**, with an option to enable or disable it.
- **Security hardening** for outgoing emails, PDF generation, and template rendering (security patch).
- **Folder image browsing** in the media lightbox, with a new folder summary status bar.
- **Retry option for failed media uploads**.
- **Core Version** is now shown on the System Information page.

### Improvements

- Shop filters: working category filter, reliable price slider, and a matching rating filter.
- Media upload experience with clearer progress and accurate per-file results.

### Bug Fixes

- Fixed prices not formatting or filtering correctly where a comma is the decimal separator.
- Fixed the Enable Quick Shop option being ignored in product list view.
- Fixed sold-out products showing in homepage blocks, and sorted them last.
- Fixed the live viewers row showing when the count is zero.
- Fixed product filter forms breaking with nested query parameters.
- Fixed accents above capital letters being clipped in the banner marquee.
- Fixed sticky header pinning, double-step quantity, and size popup issues.
- Fixed radio fields rendering incorrectly with blank options or custom theme classes.
- Fixed contact form custom fields: dropdown options box, field registration, and optional email.
- Fixed the base language name changing when two locales share the same code.
- Fixed the media library filter sending the wrong file type on mobile.
- Fixed a finished upload batch clearing files from a later upload.
- Fixed responsive image sizes when the base image has no height.
- Fixed HTML entities showing in `llms.txt` output.

## Version 1.0.6 - July 10, 2026

### New Features

- **Hide sticky header on scroll down** option - turn it off to keep the header pinned to the top at all times.
- **Override main bar colours** switch, off by default, so each header style keeps its own colours until you choose your own.

### Bug Fixes

- Fixed the Main bar background and Main bar text colours under Theme Options → Header having no effect on the header.
- Fixed the Sticky header option only removing the header's drop shadow instead of actually un-sticking the header.

## Version 1.0.5 - July 7, 2026

### New Features

- **Loading animation** on the product gallery and price while a variation is switching.

### Improvements

- Theme asset versioning, so updated scripts and styles load reliably after an update instead of serving a cached copy.

### Bug Fixes

- Fixed unavailable product variations (sizes and colours) staying clickable - they now disable automatically instead of showing a "Please select attributes" message.

## Version 1.0.4 - June 27, 2026

### New Features

- **Admin settings for previously hardcoded theme content**.
- **Editable footer features strip** and a **footer menu widget**.
- **Enhanced Conversions** support for website tracking (Google Ads).
- **Dynamic `llms.txt` fallback** for AI crawlers.

### Improvements

- Customer dashboard redesigned to match the theme design.
- Overall UI improvements.
- Faster pages - cookies are stripped on publicly cacheable responses.
- Cookie consent accessibility (WCAG contrast and accessible dialog labels).
- Comment validation.

### Bug Fixes

- Fixed the currency symbol display in client-side prices.
- Fixed spacing on the become-a-vendor form.
- Fixed image fields not saving in shortcode tab items beyond the first.
- Fixed layout shift from lazy-loaded images by resolving their dimensions.
- Fixed paid plugins not opening the purchase page from the plugin detail modal.
- Fixed the email logo aspect ratio and restored footer social links in emails.
- Fixed sub-folder installations not resolving URLs correctly.

## Version 1.0.3 - June 9, 2026

### Bug Fixes

- Fixed the "Notify me when available" button on out-of-stock products not opening the Back in Stock popup - its modal trigger was being removed during content sanitisation.
- Fixed plugin content injected on the product detail page (Back in Stock, reviews/comments, extra tabs, ads, and other hook-based widgets) losing its interactive attributes, so its buttons and popups now work on click.

## Version 1.0.2 - June 3, 2026

### Improvements

- Updated the bundled Botble platform with the latest fixes and improvements.

### Bug Fixes

- Fixed the two-column FAQ (side call-to-action) layout not being selectable in the page builder and reverting to accordion after editing a page.
- Fixed plugin content such as Loyalty points and E-wallet not rendering on the product and cart pages.
- Fixed the Back in Stock notify form on out-of-stock products ignoring its Modal or Inline display-mode setting.
- Fixed applied coupon discounts going out of sync with the cart - they are now removed automatically when no longer applicable.
- Fixed the Recently Viewed Products shortcode not rendering, and the theme erroring on older Ecommerce plugin versions.
- Fixed the Simple Slider per-slide button label not being kept when saving.
- Fixed an order update error caused by orders with negative totals during payment reconciliation.
- Fixed horizontal page drag on mobile when a section overflows the viewport.

### Removed

- Removed the non-functional Card hover effect option - hover is controlled by the card style. The style-2 card action buttons are now contained within the card.

## Version 1.0.1 - May 28, 2026

### New Features

- **Per-slide custom button label** for the Simple Slider.
- **Sidebar Bullets widget** for the product detail sidebar.
- Social login buttons now render inside the sign-in and register popups.

### Improvements

- Faster homepage hero loading and reduced layout shift when popups open.

### Bug Fixes

- Fixed the shop page sidebar filter (Left and Right layouts) not opening on mobile and tablet.
- Fixed Load More and Infinite scroll pagination not loading additional products on the shop page.
- Fixed the product image lightbox stretching square and landscape images.
- Fixed the newsletter popup "Don't show again" checkbox being invisible.
- Fixed Hero Sm and Hero Md thumbnail sizes failing to save with a height error.
- Fixed mobile cart, sticky product bar, and header logo display issues.

## Version 1.0.0 - May 19, 2026

### Initial Release

First release of Amerce - Multipurpose eCommerce & Multivendor Marketplace Laravel script built on Botble CMS.

### Features

- **20 niche home presets**: Fashion, Electronics, Furniture, Cosmetic, Organic, Jewelry, Sport, Sneaker, Headphone, Pod, Baby, Pet Care, Auto, Construction, Bags & Accessories, Home Decor, Garden, Wellness, Office Equipment, Fashion Modern.
- **47 shortcodes** (46 theme-native + 1 simple-slider override) for fully visual homepage editing via the UI Block builder.
- Built-in **multivendor marketplace** support.
- **14 header styles** and **9 footer styles**, each configurable through theme options.
- Full eCommerce coverage: discounts/coupons, tax rules, flash sales, order returns, abandoned carts, cart persistence, wishlist, compare, reviews, digital products, product variations, product specifications, product options, import/export.
- Multiple payment gateways: PayPal, Stripe, Paystack, Razorpay, Mollie, SSLCommerz, COD, plus a developer integration guide for custom gateways.
- Multiple shipping methods: flat rate, free shipping, shipping by location, Shippo integration, custom provider hooks.
- Multi-language with RTL support.
- Google Analytics, Google Tag Manager, Facebook Pixel integration.
- Newsletter, abandoned-carts recovery, customer reviews, and webhook system.
- Demo-data seeders per niche preset - one command reproduces the live demo for that niche.
