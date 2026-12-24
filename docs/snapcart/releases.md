# Release Notes

## 1.0.12 (2026-12)

- Added a way to link a guest order to a customer account from the order page
- Added a permission for changing payment status, with each change saved in the activity log
- Improved SSLCommerz notifications for pending, failed and cancelled payments
- Fixed paid orders being changed by a checkout page left open in another tab
- Fixed order items sometimes being duplicated when checkout is submitted
- Fixed missing order translations in several languages
- Removed the delivery time options in Theme Options, which had no effect

::: warning Check your staff roles
Changing the status of a payment now needs its own permission. It is not granted automatically: open the roles of staff who confirm payments and tick **Payments → Edit**.
:::

## 1.0.11 (2026-12)

- Upgraded Laravel, Stripe, Mollie and other third-party libraries to their latest versions
- Added catalog mode that hides all product prices and the cart
- Added request limits to order tracking, digital downloads, payment proof and coupon lookups
- Improved security of digital product download links
- Improved Plugins pages with status counts, grid/list view, loading placeholders and dark mode fixes
- Improved license activation form with clear steps for each purchase channel
- Improved PHP 8.5 and 8.6 compatibility of the installer and admin panel
- Improved page speed on multilingual sites with large menus
- Improved dashboard reliability when Google Analytics responds slowly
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
- Fixed security issues in media uploads, SEO meta tags and shortcode embeds (security patch)
- Thanks to security researcher Arya Portal for responsibly reporting the digital download and customer account issues fixed in this release

## 1.0.10 (2026-11)

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added Pay Again option so customers can retry a failed online payment
- Added page cache support for shop pages
- Added option to show the included tax on tax-inclusive product prices
- Added dashboard widgets for recent orders and top products
- Added visual preview pickers for product gallery style and video position
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Added color options and new preview styles for the cookie consent banner
- Added redesigned analytics widgets for pages, browsers and referrers
- Improved page caching on pages with the mini cart
- Improved payment methods page with status badges, sorting and a default method
- Improved checkout and order processing speed
- Improved Razorpay, Stripe, PayPal, Paystack and SSLCommerz payment verification and refunds
- Improved accuracy of taxes, coupons, flash sales and stock at checkout
- Improved security of checkout, cart, customer accounts and orders
- Improved product imports, invoices and product data for Google Search
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables, activity logs and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds, social sharing tags and visitor view counts
- Fixed a privilege escalation issue in user management (security patch)

## 1.0.9 (2026-09)

- Added external product fields to product import/export
- Added link to external store for affiliate products
- Added database connection check in the installer before saving settings
- Improved Google Fonts loading to recover gracefully from failed downloads
- Fixed background tint colors on primary and secondary sections
- Fixed promotion prices not showing on product pages and listings
- Fixed Razorpay captured payments being lost or overwritten
- Fixed checkout reusing an order already completed in another tab
- Fixed duplicate orders from overlapping checkout submissions
- Fixed Buy Now stacking quantities and duplicating cart items
- Fixed option price not updating after changing product variant
- Fixed upsell bundle swatches changing the main product
- Fixed license codes missing from digital product emails
- Fixed shipping method not kept when switching provider at checkout
- Fixed Stripe charging a different payment fee than quoted at checkout
- Fixed checkout validation field names not being translated
- Fixed checkout crashing on malformed address or tax information input
- Fixed product specifications crashing on array option values
- Fixed underpaid gateway payments not being flagged on orders
- Fixed product stock being deducted twice at checkout
- Fixed invoices showing the wrong payment status
- Fixed last breadcrumb item linking to the wrong URL
- Fixed translation search not matching already-translated text
- Fixed installer breaking database passwords that contain special characters
- Fixed abandoned installer wizard not expiring
- Fixed nested sitemap index on multilingual sites
- Fixed media library showing every file in the root folder on UUID-based installs
- Fixed cookie consent notice reappearing after rejection and completed its translations
- Fixed admin appearance settings failing to save
- Fixed image width/height not added to images with unquoted attributes
- Fixed a faulty dashboard menu extension breaking the admin layout
- Fixed phone country list closing after a tap on touch devices

## 1.0.8 (2026-09)

- Added an AI crawler policy for robots.txt and llms.txt
- Added optional anchor links on blog post headings
- Added a centered popup style with a backdrop for the cookie consent banner
- Added bulk delete for menu items, translated into all languages
- Added the ability to prefill the login email from a link
- Added filters to customize the robots.txt and custom CSS file paths
- Added many new icons to the icon library
- Added Persian (Farsi) translations across the admin panel
- Improved Japanese translations across the store and theme
- Improved Japanese translations across the admin panel
- Improved performance when saving and rendering large multi-level menus
- Improved page load speed with cached font styles and shared skeleton styles
- Improved performance by removing a repeated database lookup on every request
- Improved page speed by no longer inlining oversized language flag images
- Improved form performance by skipping unnecessary server-side validation checks
- Fixed cart actions still showing when the cart is disabled
- Fixed the shipping fee not recalculating when the state changes at checkout
- Fixed a leftover checkout workaround being applied after updating
- Fixed memory exhaustion when processing very large images in the media manager
- Fixed the gallery Insert button being unreachable on short screens
- Fixed double-tap selection and the media modal footer on touch devices
- Fixed public page caching for visitors with a session, cookies, or flash messages
- Fixed contact messages not being marked as read when opened, and a wrong unread counter
- Fixed front-end forms containing a field named "language" returning a 404 error
- Fixed robots.txt and other root files being redirected to a language prefix
- Fixed shortcodes appearing in the llms-full.txt output
- Fixed blog post structured data and added missing article meta tags
- Fixed the blog categories widget counting unpublished posts
- Fixed page 1 of paginated lists not redirecting to the canonical URL
- Fixed the dial code being duplicated in phone number fields
- Fixed phone number fields when several forms appear on the same page
- Fixed radio options with an empty value not being selectable
- Fixed line breaks being removed inside code, preformatted, and textarea blocks
- Fixed inline scripts breaking when HTML whitespace is minified
- Fixed plugin cards not displaying correctly in dark mode
- Fixed theme translation re-import skipping inherited theme files
- Fixed the re-import button on the theme translations page
- Fixed sub-folder installations writing an incorrect site URL setting
- Fixed installation failing when clearing existing user data
- Fixed newsletter emails: missing translations, broken site title, and Vietnamese labels
- Fixed email settings not being reapplied after they are changed
- Fixed settings being cached as loaded after a failed read
- Fixed the custom CSS file link in the member dashboard when the filename is customized

## 1.0.7 (2026-07)

- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Added a setting to enable or disable the dynamic llms.txt file
- Added Core Version to the System Information page
- Improved media upload experience with clearer progress and accurate per-file results
- Fixed the checkout country, state, and city pickers on mobile devices
- Fixed the primary font not applying site-wide and horizontal overflow on small screens
- Fixed fixed product bars causing layout issues on Android
- Fixed radio fields rendering incorrectly with blank options or custom theme classes
- Fixed contact form custom fields: dropdown options box, field registration, and optional email
- Fixed base language name changing when two locales share the same code
- Fixed media library filter sending the wrong file type on mobile
- Fixed a finished upload batch clearing files from a later upload
- Fixed responsive image sizes when the base image has no height
- Fixed pages containing CSRF tokens being cached publicly
- Fixed analytics reports over-counting totals for the selected period
- Fixed dial code being removed from single-country phone fields
- Fixed sidebar menu highlighting the wrong item on nested pages
- Fixed HTML entities showing in llms.txt output

## 1.0.6 (2026-06)

- Added Enhanced Conversions support for website tracking (Google Ads)
- Added a dynamic llms.txt fallback for AI crawlers
- Improved cookie consent accessibility (WCAG contrast and accessible dialog labels)
- Improved comment validation
- Improved page speed by stripping cookies on publicly cacheable responses
- Fixed theme primary and footer colors now applying consistently across the site
- Fixed sub-folder installations not resolving URLs correctly
- Fixed email logo aspect ratio and restored footer social links in emails
- Fixed paid plugins not opening the purchase page from the plugin detail modal
- Fixed layout shift from lazy-loaded images by resolving their dimensions
- Fixed image fields not saving in shortcode tab items beyond the first
- Fixed media library not rebuilding the public disk after changing the upload path

## 1.0.5 (2026-06)

- Improved pagination with a redesigned circular button style
- Improved page speed with an option to collapse HTML whitespace
- Fixed product gallery thumbnail strip to allow horizontal scrolling
- Fixed cart links and popups not working under non-default language URLs
- Fixed review form spacing and cross-sell carousel arrow alignment
- Fixed authentication form input icon alignment
- Fixed multilingual sitemaps so /sitemap.xml returns a proper sitemap index and per-locale sitemaps are reachable
- Fixed slug translations matched by language code instead of URL prefix
- Fixed table rendering on admin pages that display multiple tables
- Fixed admin notification count not refreshing when new notifications arrive
- Fixed admin AJAX errors showing unclear messages when the network response is missing
- Fixed a validation error when using captcha on custom forms
- Fixed UTF-8 corruption when saving data containing special characters
- Fixed language code validation to block injection-style values (security patch)
- Fixed model class validation on translation import and export (security patch)
- Fixed the Vite build pipeline to run on Windows

## 1.0.4 (2026-05)

- Added simple-slider shortcode override that renders like the hero carousel with optional newsletter form toggle
- Added toggle to disable white filter on footer logo for full-color logo support
- Improved product detail UI for visual swatches, site-info widget, and customer reviews
- Improved category page to render rich-text descriptions as HTML
- Improved visual swatch fallback to display attribute title when no color or image is configured
- Improved footer and product card UI
- Fixed type error when rendering store rating stars on PHP 8+
- Fixed order page layout

## 1.0.3 (2026-05)

- Upgraded frontend build pipeline to Vite 8
- Added option to toggle white filter on footer logo
- Added newsletter form toggle to simple-slider shortcode
- Added Site Information widget support outside footer with card-style layout
- Added hourly auto-clear cache cron for framework cache
- Added configurable cache size warning threshold
- Added cascading source/module/group filters and search in translations manager
- Added Google Consent Mode v2 for Google Tag Manager in cookie consent
- Added pluggable cookie consent styles
- Added plugin validation error messages on activation
- Added persistent search and status filters in plugin management
- Added explicit database mapping support in theme presets installer
- Added configurable session serializer via environment variable
- Improved simple-slider shortcode to render hero-carousel layout
- Improved product detail UI: attribute swatches, product options, and review section
- Improved category description rendering to support rich HTML content
- Improved product description to inherit editor styling for headings, lists, and tables
- Improved cross-sale section UI on product pages
- Improved installer and system updater reliability
- Improved media with responsive srcset and WebP support
- Improved PDF generation
- Improved page speed and overall performance
- Improved German translations with proper terms
- Improved command to check missing theme options
- Fixed product card and checkout UI inconsistencies
- Fixed currency switcher not updating on lazy-loaded shortcodes and widgets
- Fixed media uploads to surface real PHP errors on shared hosting
- Fixed session invalidation migration and login listener
- Fixed language auto-detection when default locale visible in URL
- Fixed locale download to only copy target locale files
- Fixed translation save to invalidate opcache and broadened search
- Fixed update downloads with retry on flaky connections and corrupted zips
- Fixed theme typography options to be shared across locales
- Fixed font fallback for non-Latin scripts to use system stack
- Fixed theme auto-image reset to allow utility class overrides
- Fixed datepicker year visibility and improved search tab ordering
- Fixed URL generation for translated slug key and prefix in non-default locales
- Fixed selector download modal

## 1.0.2 (2026-03)

- Upgraded to Laravel 13
- Added public cache control headers for Varnish/CDN compatibility
- Added .ico format support in media uploads
- Added configurable batch size, start offset, and progress bar for thumbnail generation
- Improved UI enhancements
- Improved content importer with included files support
- Improved caching and database query performance
- Improved user profile with password placeholders and hash-based tab navigation
- Improved email settings and password field UX
- Improved media manager: video handling, file moving, and toolbar behavior on iPad
- Improved theme options and shortcode caching
- Improved thumbnail generation command
- Improved SEO and overall performance
- Fixed copyright information
- Fixed potential error handling
- Fixed locale-specific permalink prefixes not applied to slug translations
- Fixed visitor locale not preserved in confirmation emails
- Fixed visual builder toolbar hidden behind browser chrome on iPad/Safari
- Fixed media rename allowing executable file extensions (security patch)
- Fixed serialization and caching issues

## 1.0.1 (2026-03)

- Added new theme styles and customization options
- Added new widgets for enhanced page layouts
- Improved Lighthouse scores: accessibility 89→100, SEO 92→100
- Improved touch target sizing for Lighthouse best practices
- Improved translations across multiple languages
- Improved UI consistency and overall design
- Improved theme seeder with better data
- Improved theme options: rewritten to use fluent API (ThemeOptionSection)
- Improved theme options: moved sticky header toggle to Features section
- Fixed iOS safe area inset in bottom nav related elements
- Fixed promo card icon selection to use IconField (coreIcon)
- Fixed Menu model usage instead of undefined getMenus() facade method
- Fixed View Cart link navigation by removing data-dismiss attribute
- Fixed aria-hidden focusable issue in slick slider
- Fixed slick slide tabindex on aria-hidden slides
- Fixed cache busting with asset version bump

## 1.0.0 (2026-02-03)

- Initial release
- Mobile-focused design optimized for 480px viewports
- Bottom navigation with 5 tabs (Home, Categories, Cart, Account, More)
- Floating contact buttons (Zalo, Phone, Messenger)
- AJAX cart with modal popup
- Sticky footer cart bar
- One-page checkout
- Product reviews and social proof badges
- 8 homepage shortcodes (hero carousel, featured products, categories, flash sale, reviews, brands, blog posts)
- Multiple payment gateway support (PayPal, Stripe, Paystack, Razorpay, Mollie, SSLCommerz)
- RTL language support
- Lazy loading images
- Accessibility improvements
