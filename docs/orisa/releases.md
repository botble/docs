# Release Notes

## 1.0.12 (2026-12)

- Added linking a guest order to an existing customer account from the order page
- Added a separate permission for changing a payment's status, with manual changes kept in the activity log
- Improved order page translations in all languages
- Improved SSLCommerz handling of pending, failed and cancelled payments
- Fixed checkout errors on new installs that use one of 10 homepage demos (missing database tables)

## 1.0.11 (2026-12)

- Added Partners block options to turn off the ticker edge fade, scroll movement and logo invert
- Improved translations for the Partners block in all languages
- Fixed the Services block not following the Order field of each service
- Fixed partner logos in the ticker wrapping onto a second row while images load
- Fixed hamburger menu links cut off on short screens
- Fixed links inside blocks on service and project pages using the text link colour
- Fixed the heading font not applied in some home page sections and the footer
- Fixed centred images in page content showing left-aligned or squashed on phones

## 1.0.10 (2026-12)

- Added request limits to order tracking, digital downloads, payment proof and coupon lookups
- Improved security of digital product download links
- Fixed customer accounts staying signed in on other devices after a password change
- Fixed the top products dashboard widget crashing when a product was deleted
- Thanks to security researcher Arya Portal for responsibly reporting the digital download and customer account issues fixed in this release

## 1.0.9 (2026-12)

- Upgraded Laravel and third-party libraries to the latest versions
- Added sort order field for team members so the Teams section shows them in your chosen order
- Added catalog mode that hides all product prices and the cart
- Added clearer license activation help for CodeCanyon, Botble Marketplace and other buyers
- Improved Stripe payments with 3-D Secure support in API Charge mode
- Improved Plugins pages with a refreshed layout and loading placeholders
- Improved speed of language routes, email settings and form validation
- Improved PHP 8.5 and 8.6 compatibility of the installer and admin panel
- Fixed extra empty space below the header on phones and tablets
- Fixed header logo and menu hidden behind the first section on some homepage demos
- Fixed products missing from the cart when several are added quickly
- Fixed invoice status not matching the order's payment status
- Fixed Razorpay orders saving a shipping address without a name
- Fixed Mollie payment status updates after the Mollie library upgrade
- Fixed team member pages showing an error in a second language on multilingual sites
- Fixed emails being sent in the admin's language instead of the chosen email language
- Fixed installer success and error messages, and expired installer sessions
- Fixed clearing multi-choice theme options
- Fixed dashboard chart dates for ranges longer than one year
- Fixed Google Analytics widgets hanging when Google responds slowly
- Fixed IndexNow errors on sites without an IndexNow API key
- Fixed security issues in media uploads, SEO meta tags and shortcode embeds (security patch)

## 1.0.8 (2026-11)

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added 10 new homepage demos: branding, startup, 3D, motion, architecture, photography and more
- Added translations of all homepage demos
- Added reduced-motion support for visitors who turn off animations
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
- Improved page speed with optimized image loading, menu caching and on-demand effect scripts
- Improved theme scripts with readable source files for easier customization
- Improved animations, dark mode, RTL and mobile layout of homepage demos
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
- Fixed wishlist and compare pages not loading
- Fixed a privilege escalation issue in user management (security patch)

## 1.0.7 (2026-09)

- Added external product fields to product import/export
- Added database connection check in the installer before saving settings
- Improved scrolling on touch devices by disabling smooth scroll
- Improved Google Fonts loading to recover gracefully from failed downloads
- Fixed footer style 3 brand text wrapping and layout
- Fixed review modal going off-screen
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

## 1.0.6 (2026-09)

- Added an ecommerce products carousel block
- Added product tag and collection page templates
- Added an option to hide the header language switcher
- Added a UI block title font size option, sale badge, and specification sidebar
- Added a section title to every Services block style
- Added configurable heading levels for blog archives and About Us items
- Added matching products and all content types to site search results
- Added Persian (Farsi) translations for the theme and store
- Added an AI crawler policy for robots.txt and llms.txt
- Added optional anchor links on blog post headings
- Added a centered popup style with a backdrop for the cookie consent banner
- Added bulk delete for menu items, translated into all languages
- Added the ability to prefill the login email from a link
- Added filters to customize the robots.txt and custom CSS file paths
- Added many new icons to the icon library
- Added Persian (Farsi) translations across the admin panel
- Improved Japanese translations across the admin panel
- Improved performance when saving and rendering large multi-level menus
- Improved page load speed with cached font styles and shared skeleton styles
- Improved performance by removing a repeated database lookup on every request
- Improved page speed by no longer inlining oversized language flag images
- Improved form performance by skipping unnecessary server-side validation checks
- Fixed right-to-left layout for the offcanvas menu, search field, newsletter arrow and sort caret
- Fixed cart actions still showing when the cart is disabled
- Fixed applying and removing a coupon on the cart page
- Fixed menu item icons not showing in desktop and mobile menus
- Fixed the products carousel pagination
- Fixed the hero banner service tags field for styles 2 and 3
- Fixed blog archive titles and metadata not being unique per page
- Fixed Content Block style 7 rendering placeholder links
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

## 1.0.5 (2026-07)

- Added a multi-image portfolio gallery with slider navigation and lightbox
- Added a boxed Content page template for text pages
- Added editable and translatable service items (skills)
- Added product gallery and content width options
- Added products, projects, services, and pages to site search results
- Added Persian (fa) translations for the theme and store
- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Added a setting to enable or disable the dynamic llms.txt file
- Added Core Version to the System Information page
- Improved translations across multiple languages
- Improved media upload experience with clearer progress and accurate per-file results
- Fixed dark-mode logos, mobile footer, and offcanvas styling
- Fixed plan descriptions and excluded features not showing
- Fixed the contact form phone input and the header top bar setting
- Fixed animations and letter spacing in right-to-left languages
- Fixed the project lightbox jumping while scrolling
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
- Fixed customers not returning to the page they came from after registering

## 1.0.4 (2026-06)

- Added a project link field to portfolio items
- Added Enhanced Conversions support for website tracking (Google Ads)
- Added a dynamic llms.txt fallback for AI crawlers
- Improved page speed by stripping cookies on publicly cacheable responses
- Improved cookie consent accessibility (WCAG contrast and accessible dialog labels)
- Improved comment validation
- Fixed cart issues: variation selection, buy-now, delete icon, and item removal
- Fixed plain-text author names and first-page blog pagination
- Fixed FAQ accordion icons and the product sort dropdown
- Fixed dark-mode styling on the login and register pages
- Fixed media library not rebuilding the public disk after changing the upload path
- Fixed image fields not saving in shortcode tab items beyond the first
- Fixed layout shift from lazy-loaded images by resolving their dimensions
- Fixed paid plugins not opening the purchase page from the plugin detail modal
- Fixed email logo aspect ratio and restored footer social links in emails
- Fixed sub-folder installations not resolving URLs correctly

## 1.0.3 (2026-06)

- Upgraded core system to the latest version
- Added option to hide header spacing per page
- Added heading level option for homepage section titles
- Improved PageSpeed with a collapse white space option
- Improved logo sizing consistency across the theme
- Fixed phone number country dropdown not opening on touch devices
- Fixed image alt text not using the media library value in content blocks
- Fixed header search toggle being ignored in the search popup
- Fixed page loader error on pages without a logo

## 1.0.2 (2026-05)

- Added Coming Soon page with editable meta fields in admin
- Added announcement bar in header top
- Added more shortcodes and per-shortcode title heading level option
- Added case study metric columns to portfolio projects
- Added configurable office heading and icon for contact form
- Added configurable decoration icon for About Us and Projects sections
- Added logo size options and responsive style-2 large layout
- Improved portfolio plugin
- Improved SEO with proper heading hierarchy and external link security
- Improved overall stability and performance
- Fixed cart UX: total refresh, count badge visibility, and row removal after delete
- Fixed search overlay click-through when inactive
- Fixed content block style-1 icons rendering
- Fixed shortcode image rendering with corrupted paths
- Fixed empty pricing plans rendering
- Fixed contact form content rendering
- Fixed sitemap generation

## 1.0.1 (2026-04)

- Added About 3 and Services 2 page layouts aligned with HTML reference
- Fixed pricing plans tab data seeding and featured plan filter
- Fixed About Us shortcode rendering
- Fixed shortcode admin forms to match style-specific blade rendering
- Fixed text-scale animation leading whitespace
- Fixed installer issues

## 1.0.0 (2025-04-07)

- Initial release
- 5 homepage demos: Creative Agency, Digital Agency, Marketing Agency, AI & Tech Agency, Personal Creative
- 21+ shortcodes with 57+ style variants
- Dark mode / Light mode toggle (system / light / dark)
- RTL (Right To Left) language support
- Ecommerce integration (product archive, product detail, cart, wishlist, compare, checkout)
- Magic cursor powered by Matter.js physics engine
- CSS-based scroll animations throughout all sections
- Bootstrap 5.x framework
- Font Awesome Pro 6 icons bundled (no CDN)
- Multi-language support (24 locales pre-translated)
- Google Analytics integration
- SEO optimized with meta management and sitemap
- Fully responsive design for desktop, tablet, and mobile
- Powerful admin panel with theme options
- Newsletter popup with customizable delay
- Contact form with Google reCAPTCHA support
- Portfolio/project showcase with detail pages
- Services section with detail pages
- Team member profiles
- Pricing tables
- FAQ sections
- Blog with categories, tags, and comments
- 3 header style variants + 5 footer style variants
- Child theme support for safe customization
