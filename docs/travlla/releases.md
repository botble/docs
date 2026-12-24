# Release Notes

This page contains the release notes for Travlla, detailing the changes and improvements in each version.

## Version 1.0.5 – December 2026

- Upgraded Laravel and third-party libraries to the latest versions
- Added sort order field for team members so the Teams section shows them in your chosen order
- Added clearer license activation help for CodeCanyon, Botble Marketplace and other buyers
- Improved Stripe payments with 3-D Secure support in API Charge mode
- Improved Plugins pages with a refreshed layout and loading placeholders
- Improved speed of language routes, email settings and form validation
- Improved PHP 8.5 and 8.6 compatibility of the installer and admin panel
- Fixed decorative images blocking clicks on nearby buttons and links
- Fixed team member pages showing an error in a second language on multilingual sites
- Fixed emails being sent in the admin's language instead of the chosen email language
- Fixed installer success and error messages, and expired installer sessions
- Fixed clearing multi-choice theme options
- Fixed dashboard chart dates for ranges longer than one year
- Fixed Google Analytics widgets hanging when Google responds slowly
- Fixed IndexNow errors on sites without an IndexNow API key
- Fixed security issues in media uploads, SEO meta tags and shortcode embeds (security patch)

## Version 1.0.4 – November 2026

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added dashboard widgets for booking revenue, upcoming departures and top tours
- Added editable images, customer avatars and a rating strip to homepage blocks
- Added a command to correct the currency shown on old bookings
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Added color options and new preview styles for the cookie consent banner
- Added redesigned analytics widgets for pages, browsers and referrers
- Improved tour booking prices on multi-currency sites: services, coupons, taxes and Stripe totals
- Improved admin-created bookings to follow the same tax and coupon rules as checkout
- Improved security of tour booking payments
- Improved logo options, child theme support and the Enquire Now button
- Improved payment methods settings with status badges and a default method
- Improved PayPal, Stripe, Razorpay and SSLCommerz payment verification and refunds
- Improved vendor earnings and booking reports on multi-currency sites
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables, activity logs and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds, social sharing tags and visitor view counts
- Fixed shortcode block settings being lost when saving
- Fixed a privilege escalation issue in user management (security patch)

## Version 1.0.3 – September 2026

- Added theme option to turn off the custom cursor effect
- Added database connection check in the installer before saving settings
- Fixed Stripe charging a different payment fee than quoted at checkout
- Fixed Razorpay captured payments being lost or overwritten
- Fixed tour booking REST API endpoints to work end to end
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

## Version 1.0.2 – September 2026

- Added terms & conditions and captcha support to contact forms
- Added bulk delete for menu items
- Added login email prefill from a verified link
- Improved menu saving performance
- Improved page loading by no longer inlining oversized language flag images
- Improved SEO by redirecting the first paginated page to its canonical URL
- Improved newsletter email templates and Vietnamese translations
- Improved Japanese translations across the admin panel
- Fixed group size limits not being enforced when creating bookings in the admin
- Fixed footer contact rows still showing when the option is cleared
- Fixed out-of-memory errors when processing large image uploads
- Fixed logged-in pages and flash messages being served from the public cache
- Fixed the gallery Insert button being unreachable on short screens
- Fixed phone number fields duplicating the dial code and breaking on pages with multiple forms
- Fixed the blog category widget counting unpublished posts
- Fixed contact message unread count and marking messages as read
- Fixed installation writing an incorrect root URL for sub-folder installs
- Fixed re-importing theme translations on the translations page
- Fixed robots.txt and sitemap being redirected to a language prefix
- Fixed forms with a language field unexpectedly switching the site locale
- Fixed settings failing to load after a temporary read error
- Fixed inline scripts breaking when page HTML is minified
- Fixed plugin cards not rendering correctly in dark mode
- Fixed validation errors on fields using custom rules

## Version 1.0.1 – July 2026

- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Added a setting to enable or disable the dynamic llms.txt file
- Added Core Version to the System Information page
- Improved site search with a dedicated results page and a refined search modal
- Improved header layouts on mobile and laptop screens across all header styles
- Improved page loading speed by compressing bundled theme images
- Improved media upload experience with clearer progress and accurate per-file results
- Fixed unpublished services and add-ons being selectable when creating bookings in admin
- Fixed completed bookings being reverted to an earlier status
- Fixed the preloader still showing when the preloader option is disabled
- Fixed media manager double-tap selection and modal footer display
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

## Version 1.0.0 – June 25, 2026

### Initial Release
- First public release of **Travlla - Travel & Tour Booking Laravel System**, built on Botble CMS.
- 5 ready-made homepage layouts.
- Tour Manager: tours, tour packages, destinations, tour categories, pricing plans, and discounts.
- Tour booking & checkout flow with customer support.
- Galleries, blog, contact, newsletter, and pages modules.
- Travel-focused UI blocks (shortcodes): popular tours, popular destinations, tour categories, offers & deals, testimonials, and more.
- Multi-language and full RTL support.
- SEO & sitemap support, Google Analytics integration.
- Media system with Amazon S3, DigitalOcean Spaces, BunnyCDN, and Wasabi support.
- Fully responsive, PSR-12 compliant codebase.
