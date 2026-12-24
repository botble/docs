# Changelog

All notable changes to License Manager are documented here. The latest version is always available through `Platform Administration` -> `System Updater` in your admin panel.

## Version 1.1.12

_Released in December 2026_

- Added the activation username with a copy button and wrong-username hints in the customer portal
- Improved the invalid license message to say the username may be wrong
- Improved the Installed and Add new plugin pages with status counts, list view and loading placeholders
- Improved license activation form with clear steps for each purchase channel
- Fixed the customer portal exposing other buyers' license codes and activations (security patch)
- Fixed the customer picker in the admin failing when no keyword is typed
- Fixed pasted license codes with spaces not matching in the customer activation search
- Fixed multi-check theme options that could not be cleared once set
- Fixed emails showing the app name instead of the site title
- Fixed emails being sent in the admin dashboard language instead of the chosen email language
- Fixed installer success and error messages, and expired installer sessions
- Fixed chart month and day names not following the admin language
- Fixed the plugin pages in dark mode and the update count on the Plugins page
- Fixed uploads allowing server-executable files in public folders (security patch)
- Fixed a security issue in embed shortcode attributes and SEO meta tags (security patch)

## Version 1.1.11

_Released in November 2026_

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Improved Envato login by removing an unneeded nightly token refresh
- Improved internal API validation of long license types and invoice numbers
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds and social sharing tags
- Fixed a privilege escalation issue in user management (security patch)

## Version 1.1.10

_Released in September 2026_

- Added verification of locally issued licenses on the license check endpoint
- Added Envato invoice number storage and search
- Added internal API endpoint to change a license type
- Added database connection check in the installer before saving settings
- Fixed version uploads through the internal API
- Fixed installer breaking database passwords that contain special characters
- Fixed abandoned installer wizard not expiring
- Fixed nested sitemap index on multilingual sites
- Fixed media library showing every file in the root folder on UUID-based installs
- Fixed admin appearance settings failing to save
- Fixed image width/height not added to images with unquoted attributes
- Fixed a faulty dashboard menu extension breaking the admin layout
- Fixed phone country list closing after a tap on touch devices

## Version 1.1.9

_Released in September 2026_

- Added a daily count of API calls per endpoint
- Added download tracking across every delivery path
- Added extra per-target files that can be served from a version
- Added bulk delete for menu items, translated into all languages
- Added the ability to prefill the login email from a link
- Added filters to customize the robots.txt and custom CSS file paths
- Added many new icons to the icon library
- Improved Japanese translations across the admin panel
- Improved performance when saving large multi-level menus
- Improved performance by removing a repeated database lookup on every request
- Improved form performance by skipping unnecessary server-side validation checks
- Fixed large licence exports being cut short
- Fixed licences expiring a day early
- Fixed internal API keys ignoring their selected scopes
- Fixed cached verification responses not refreshing when a licence changes
- Fixed customer activity logging breaking API requests
- Fixed memory exhaustion when processing very large images in the media manager
- Fixed double-tap selection and the media modal footer on touch devices
- Fixed public page caching for visitors with a session, cookies, or flash messages
- Fixed public cache headers being applied to non-GET requests
- Fixed the site falling back to a system font when Google Fonts cannot be downloaded
- Fixed the artisan route list command failing to run
- Fixed front-end forms containing a field named "language" returning a 404 error
- Fixed shortcodes appearing in the llms-full.txt output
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
- Fixed email settings not being reapplied after they are changed
- Fixed settings being cached as loaded after a failed read

## Version 1.1.8

_Released in August 2026_

- Added settings to control how long license verification and update check responses are cached
- Added API call counting per day and endpoint, powering the API Calls dashboard widget
- Improved license and activation edits so blocking or changing one takes effect on the next verification
- Fixed customer dashboard and token downloads not appearing in the download report
- Fixed activity logging errors interrupting license activation, verification and downloads

## Version 1.1.7

_Released in August 2026_

- Added an AI crawler policy setting that writes the matching rules into robots.txt
- Added llms.txt with an optional full-content version for AI crawlers
- Added a setting for public cache headers so a CDN or proxy can serve guest pages
- Added Persian (Farsi) translations
- Improved page speed by linking cached font styles instead of repeating them on every page
- Improved menu rendering performance on deeply nested menus
- Improved Gumroad and Lemon Squeezy settings with clearer guidance on license use limits
- Fixed activation failing with a support message when no license encryption key was set
- Fixed the Insert button being unreachable in the media library on short screens

## Version 1.1.6

_Released in July 2026_

- Added signed update releases with SHA-256 checksums so customers can verify downloads are genuine
- Added management of trusted update-signing keys from settings
- Added an opt-in setting for update integrity verification
- Added separate companion plugins for Envato, Gumroad, and Lemon Squeezy licensing
- Added automatic license generation for Lemon Squeezy purchases
- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Improved license tables by removing clutter, based on customer feedback
- Improved the upgrade flow with a notice when a payment provider companion plugin is missing
- Improved translations across all supported languages
- Improved media upload experience with clearer progress and accurate per-file results
- Fixed silent rotation of the encryption key
- Fixed the version checksum block showing when update integrity is turned off
- Fixed update signing failing when the sodium PHP extension is unavailable
- Fixed the permission check on the license settings page
- Fixed media library filter sending the wrong file type on mobile
- Fixed a finished upload batch clearing files from a later upload
- Fixed radio fields with a blank option value appearing pre-selected

## Version 1.1.5

_Released in July 2026_

- Added language switcher to the customer portal
- Added license expiry date and type columns to license listings
- Improved 'Get more licenses' to open the purchase page in a new tab
- Fixed customer license activation ownership across the customer portal

## Version 1.1.4

_Released in June 2026_

- Added Gumroad integration
- Added secure download tokens and license webhooks
- Added customer filtering by email, client ID, or serial
- Added translations for 41 languages
- Fixed releasing multiple product versions on the same day
- Fixed license usage limit counting

## Version 1.1.3

_Released on May 1, 2026_

- Upgraded to Laravel 13
- Upgraded minimum PHP version to 8.3
- Added domain violation detection with email notifications
- Added send-license-details command with improved email templates
- Added API health check widget to admin dashboard
- Added bulk license generation with per-product defaults
- Improved bulk license generator
- Improved license code validation flexibility
- Improved domain violation scanning accuracy
- Improved license check command
- Improved API activation with optional X-API-IP and X-API-URL headers
- Fixed Plugin_Upgrader conflict with theme/plugin downloads
- Fixed license expiry checks in verify endpoint
- Fixed customer email fallback for domain violation notifications

## Version 1.1.2

_Released in March 2026_

- Upgraded to Laravel 13
- Added domain violation detection with email notifications
- Added send-license-details command with improved email templates
- Added API health check widget to admin dashboard
- Added bulk license generation with per-product defaults
- Improved bulk license generator
- Improved license code validation flexibility
- Improved domain violation scanning accuracy
- Improved API activation with optional X-API-IP and X-API-URL headers
- Fixed Plugin_Upgrader conflict with theme/plugin downloads
- Fixed license expiry checks in verify endpoint
- Fixed customer email fallback for domain violation notifications

## Version 1.1.1

_Released in March 2026_

- Added bulk license generation with per-product defaults and dedicated admin page
- Added CSV import/export for licenses via data-synchronize framework with product/status/date filters
- Added customer activity logging for license activation, deactivation, verification, and download events
- Added activity logging for license bulk actions (delete, block, unblock)
- Added configurable domain normalization setting for license verification (www/non-www, http/https)
- Added diagnostic logging to license verification flow for troubleshooting
- Added missing translation keys to all 42 language files
- Improved license IP verification
- Improved internal API
- Improved export view to extend base template and fix default filter selection
- Fixed customer dashboard menu not showing when menu caching is enabled
- Fixed X-API-LANGUAGE header to be optional with English default

## Version 1.1.0

_Released in February 2026_

- Added bulk license creation with quantity field on license create form
- Added customer portal settings for page visibility, deactivation permission, and configurable "Get More Licenses" URL
- Added customer email templates (welcome and password reset) configurable in Settings &gt; Email
- Added filter/action hooks and Laravel events to all external API controllers for extensibility
- Added license_data support to update download API with backward-compatible license_file fallback
- Added Envato integration settings with collapsible toggle in General settings
- Added encryption key regeneration confirmation modal with AJAX support
- Added ViewAction to products table
- Redesigned public license verification page with card-style UI, gradient banner, and color-coded status
- Improved translations with missing keys synced across all 42 language files
- Improved admin layout with horizontal layout and full container width
- Improved Envato UI elements gated behind integration setting across all admin views
- Improved sidebar menu ordering with Pages menu after License Manager
- Fixed license blocking not deactivating active activations
- Fixed customer portal activations page showing empty when activation customer_id doesn't match client_id
- Fixed API response field mismatches between resources/controllers and database schema
- Fixed version detail showing wrong status field
- Fixed breadcrumb :product placeholder in version show/edit pages
- Fixed empty downloads column display
- Fixed settings page
- Fixed activity logs

## Version 1.0.2

_Released in February 2026_

- Added Translation plugin to manage translations from the admin panel with Google Translate integration
- Added interactive API demo application for testing License Manager API
- Added integration examples for PHP, WordPress, and Laravel platforms
- Added "Add Version" and "Manage Versions" quick actions in products table
- Added license deactivation by license code without requiring encrypted data
- Added toast notification customization options in Theme settings (position, alignment, timeout, icons)
- Added permissions for Activity Logs, PHP Obfuscator, Generate Helper, and Manual Cron
- Added status field to all external API responses
- Added legacy single-parameter download route for CMS v7.x compatibility
- Improved license code and client name matching to be case-insensitive across all API endpoints
- Improved API header naming to standardized format (X-API-KEY, X-API-URL, X-API-IP, X-API-LANGUAGE)
- Improved breadcrumbs on all License Manager settings pages
- Improved ClearExpiredCacheCommand for non-interactive environments (cron jobs)
- Improved 404 error page with modern styling
- Improved toast notifications layout on mobile devices
- Improved products table with date-only format for last release date
- Improved social login token refresh endpoints to be filterable via hooks
- Fixed property naming bug in LicenseManager client properties
- Fixed domains/IPs double JSON encoding in license activation
- Fixed license data client field fallback for legacy formats
- Fixed version file storage path and filename collisions on re-upload
- Fixed IP address validation rule in middleware

## Version 1.0.1

_Released in February 2026_

- Fix some small bugs
