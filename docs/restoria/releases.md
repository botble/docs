# Release Notes

## Version 1.1.14 - December 2026

- Added spam protection for comments: too many links or blacklisted keywords are rejected
- Improved the Installed and Add new plugin pages with status counts, list view and loading placeholders
- Improved license activation form with clear steps for each purchase channel
- Improved compatibility with PHP 8.5
- Improved speed of menus, form validation and settings
- Improved the analytics dashboard by stopping slow Google Analytics reports after 10 seconds
- Fixed sitemap IndexNow logging errors when no API key is configured
- Fixed multi-check theme options that could not be cleared once set
- Fixed emails showing the app name instead of the site title
- Fixed emails being sent in the admin dashboard language instead of the chosen email language
- Fixed installer success and error messages, and expired installer sessions
- Fixed chart month and day names not following the admin language
- Fixed the plugin pages in dark mode
- Fixed theme activation copying options and widgets when no theme was active before
- Fixed the language placeholder in German, Japanese and Portuguese edit notices
- Fixed uploads allowing server-executable files in public folders (security patch)
- Fixed a security issue in embed shortcode attributes and SEO meta tags (security patch)

## Version 1.1.13 - November 2026

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added dashboard widgets for upcoming reservations and guest forecast, with quick confirm
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Added color options and new preview styles for the cookie consent banner
- Added redesigned analytics widgets for pages, browsers and referrers
- Improved reservation status emails to send only when the status changes
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables, activity logs and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds, social sharing tags and visitor view counts
- Fixed a privilege escalation issue in user management (security patch)

## Version 1.1.12 - September 2026

- Added database connection check in the installer before saving settings
- Improved Google Fonts loading to recover gracefully from failed downloads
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

## Version 1.1.11 - September 2026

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

## Version 1.1.10 - July 2026

- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Added a setting to enable or disable the dynamic llms.txt file
- Added Core Version to the System Information page
- Improved media upload experience with clearer progress and accurate per-file results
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

## Version 1.1.8 - June 2026

- Added Enhanced Conversions support for website tracking (Google Ads)
- Added a dynamic llms.txt fallback for AI crawlers
- Improved page speed by stripping cookies on publicly cacheable responses
- Improved cookie consent accessibility (WCAG contrast and accessible dialog labels)
- Improved comment validation
- Fixed media library not rebuilding the public disk after changing the upload path
- Fixed image fields not saving in shortcode tab items beyond the first
- Fixed layout shift from lazy-loaded images by resolving their dimensions
- Fixed paid plugins not opening the purchase page from the plugin detail modal
- Fixed email logo aspect ratio and restored footer social links in emails
- Fixed sub-folder installations not resolving URLs correctly

## Version 1.1.7 - April 2026

- Added a clear pending-approval message for comments awaiting moderation, translated to 38 languages
- Improved blog posts sitemap to use a single consolidated file with page-based pagination
- Improved page speed with an option to collapse HTML whitespace
- Improved blog post descriptions to support longer text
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

## Version 1.1.6 - March 2026

- Upgraded to Laravel 13
- Added public cache control headers for Varnish/CDN compatibility
- Added email notifications for blog comments and replies
- Added terms & conditions checkbox linked to privacy policy in contact form
- Added .ico format support in media uploads
- Added configurable batch size, start offset, and progress bar for thumbnail generation
- Improved content importer with included files support
- Improved caching and database query performance
- Improved user profile with password placeholders and hash-based tab navigation
- Improved location selectors with AJAX search and pagination
- Improved email settings and password field UX
- Improved multi-language support and language switcher
- Improved media manager: video handling, file moving, and toolbar behavior on iPad
- Improved theme options and shortcode caching
- Improved thumbnail generation command
- Improved SEO and overall performance
- Fixed locale-specific permalink prefixes not applied to slug translations
- Fixed visitor locale not preserved in confirmation emails
- Fixed visual builder toolbar hidden behind browser chrome on iPad/Safari
- Fixed media rename allowing executable file extensions (security patch)
- Fixed serialization and caching issues

## Version 1.1.5 - March 2026

- Added SendGrid web API as an email provider option
- Added country search in phone number field for easier selection
- Added per-widget analytics period setting
- Added toast notifications in theme options
- Improved system updater experience
- Improved widget management modal design
- Improved notification messages
- Improved caching and database performance
- Improved theme SEO information
- Improved Google Analytics settings
- Improved translations across multiple languages
- Improved overall admin panel UI consistency
- Fixed avatar upload failing with Facebook URLs on cloud storage (R2/S3)
- Fixed language switcher error when language code is missing
- Fixed themes not showing on Appearance page
- Fixed table loading issue in admin panel
- Upgraded Laravel framework to the latest version

## Version 1.1.4 - January 2026

- Added automatic menu and widget duplication when adding a new language
- Added folder move feature in Media Library
- Added new customization options and improved form handling for comment system
- Added default author option for blog posts
- Improved Visual Builder support for multiple languages
- Improved dark mode styling for charts, alerts, and notifications
- Improved validation messages with updated icons
- Improved table layouts and dropdown actions in admin panel
- Improved translations in multiple areas
- Improved overall UI consistency and system stability
- Fixed queued email variable rendering issues
- Fixed RTL display issue for phone country code on mobile devices

## Version 1.1.3 - December 2025

- Fixed right-to-left (RTL) display issue in phone number country code
- Fixed cache for shortcodes/widgets issue when using Visual Builder
- Fixed cache-related issues
- Fixed missing page title for email template edit page
- Added support for more languages
- Added blog report page
- Added iframe shortcode for embedding external content
- Improved phone validation
- Improved widget and theme management interface
- Improved shortcode settings in admin panel
- Improved contact form interface
- Improved Visual Builder with multiple fixes
- Improved website tracking settings
- Improved cronjob settings
- Improved database performance with additional indexes
- Improved overall performance and stability
- Various bug fixes and performance improvements

## Version 1.1.2 - November 2025

- Focus on performance improvements, this version loads faster than previous
- Add visual builder to pages for easier UI management. Demo: https://cms.botble.com/admin/pages/1/visual-builder
- Add phone country code support for phone fields in contact forms, user profiles, etc.
- Add missing translations for Arabic, French, and Vietnamese
- Fix watermark issue when using Cloudflare R2 storage
- Fix minor issues on Windows hosting
- Make the script fully compatible with UUID
- Improve admin panel UI/UX, add helper texts for settings and other forms
- Update all libraries to their latest versions

## Version 1.1.0 - October 2025

- Fully translated to 40+ languages: Arabic, Bengali, Chinese, Dutch, French, German, Hindi, Italian, Japanese, Korean, Persian, Portuguese, Russian, Spanish, Turkish, Vietnamese and more
- Fix dark mode UI issues in the admin panel
- Fix icon components on Windows hosting
- Fix small bugs reported by customers
- Improve hreflang SEO for multilingual sites
- Improve UI
- Focus on performance improvements, make site load faster
- Update libraries to the latest versions

## Version 1.0.2 - September 2025

- Hotfix language issue, can't translate page content to other languages
- Fix small UI issues in the admin panel
- Improve performance, make site load faster

## Version 1.0.1 - September 2025

- Fixed UI issues on mobile devices
- Fixed some translation issues
- Improved performance, make some database queries more efficient

## Version 1.0.0 - August 22, 2025

### 🎉 Initial Release

We're excited to announce the first release of Restoria - Restaurant Management Theme for Botble CMS!

### ✨ Features

#### Homepage Variations
- Main Homepage with Minimal Hero design
- Standard Hero with classic slider
- Video Hero with immersive background
- Category Hero highlighting menu categories
- Rolling Images Hero with dynamic gallery

#### Restaurant Features
- **Menu Management System**
  - 5 different menu layout styles
  - Category organization
  - Special pricing and promotions
  - Daily specials management

- **Reservation System**
  - 3 reservation form styles
  - Online table booking
  - Email notifications
  - Reservation calendar dashboard

- **Chef Profiles**
  - Team member showcase
  - Chef biography pages
  - Skills and specialties display

- **Gallery Management**
  - Food photography galleries
  - Restaurant ambiance showcase
  - Event photo collections
  - Masonry and grid layouts

#### Design & Functionality
- Built on Bootstrap 5.x framework
- 100% responsive design
- Touch-friendly interface
- RTL language support
- Multi-language ready
- SEO optimized structure

#### Content Management
- Blog system for restaurant news
- Event management
- Testimonials and reviews
- Special offers and promotions
- Newsletter integration

#### Technical Features
- Based on Botble CMS (Laravel framework)
- Powerful admin panel
- Widget system
- Custom CSS/JS support
- Google Analytics integration
- Email configuration
- Backup system

### 📋 Requirements
- PHP >= 8.3.0
- MySQL 5.7+ or MariaDB 10.3+
- Apache, Nginx, or compatible web server
- SSL certificate recommended

### 🛠️ Installation
Fresh installation available via:
- Web interface installer
- Command line installation
- Docker support

### 📚 Documentation
Complete documentation available at: https://docs.botble.com/restoria

### 🔧 Known Issues
- None at initial release

### 💬 Support
- Documentation: https://docs.botble.com/restoria
- Support tickets: https://botble.ticksy.com
- Email: contact@botble.com

---

## Upgrade Guide

### From Fresh Installation

If this is your first installation of Restoria, follow these steps:

1. Download the latest version from CodeCanyon
2. Extract the files to your web server
3. Follow the [installation guide](/restoria/installation-web-interface)
4. Import sample data (optional)
5. Configure your restaurant settings

### Future Updates

When updates are released, you can upgrade by:

1. **Backup your site** - Always create a full backup before updating
2. **Download the update** - Get the latest version from CodeCanyon
3. **Read the changelog** - Check for any breaking changes
4. **Update files** - Replace the updated files
5. **Run migrations** - Execute any database updates
6. **Clear cache** - Clear all application caches
7. **Test thoroughly** - Verify all features work correctly

::: warning Important
Always backup your database and files before performing any updates.
:::

### Compatibility Notes

- **PHP Version**: Requires PHP 8.3.0 or higher
- **Laravel Version**: Built on Laravel 13.x
- **Botble CMS**: Compatible with latest Botble CMS version
- **Browser Support**: Chrome, Firefox, Safari, Edge (latest versions)

### Getting Help

If you encounter any issues during installation or updates:

1. Check the [documentation](https://docs.botble.com/restoria)
2. Search existing support tickets
3. Create a new support ticket at https://botble.ticksy.com
4. Contact us at contact@botble.com

---

*Thank you for choosing Restoria for your restaurant website needs! We're committed to providing regular updates and improvements.*
