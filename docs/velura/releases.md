# Release Notes

## Version 1.0.6 - December 2026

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

## Version 1.0.5 - November 2026

- Upgraded for PHP 8.5 compatibility with refreshed third-party libraries
- Added dashboard widgets for appointments, revenue and top services, with quick confirm
- Added redesigned admin dashboard with KPI tiles, system health and new widgets
- Added built-in page cache for faster page loads for guests (beta, off by default)
- Added reusable connections for media storage drivers and email mailers
- Added conditional fields and visual preview pickers in theme options
- Added color options and new preview styles for the cookie consent banner
- Added redesigned analytics widgets for pages, browsers and referrers
- Improved info side panel loading and RTL layout
- Improved image lazy loading with skeleton placeholders
- Improved overall speed with smarter caching and fewer database queries
- Improved admin tables, activity logs and shortcode previews
- Improved security of user permissions, sessions, media files and the installer
- Improved translations for all languages
- Improved emails with working subject placeholders and the site's default language for customers
- Improved reliability of the media library, imports, exports and system updates
- Improved responsive video embeds, social sharing tags and visitor view counts
- Fixed a privilege escalation issue in user management (security patch)

## Version 1.0.4 - September 2026

- Added database connection check in the installer before saving settings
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

## Version 1.0.3 - September 2026

- Added bulk delete for menu items
- Added login email prefill from a verified link
- Improved menu saving performance
- Improved page loading by no longer inlining oversized language flag images
- Improved SEO by redirecting the first paginated page to its canonical URL
- Improved newsletter email templates and Vietnamese translations
- Improved Japanese translations across the admin panel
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

## Version 1.0.2 - July 2026

- Added social login with Google and Facebook for customer accounts
- Added a dedicated service detail page layout
- Added footer and style settings to Theme options
- Added account links to the site header and mobile menu
- Added security hardening for outgoing emails, PDF generation, and template rendering (security patch)
- Added folder image browsing in the media lightbox with a new folder summary status bar
- Added a retry option for failed media uploads
- Improved the vendor dashboard, appointment details, and customer login pages
- Improved phone fields with country code selection
- Improved labels and helper text across admin forms
- Improved media upload experience with clearer progress and accurate per-file results
- Fixed installation failing at the create account step
- Fixed the total price not filling in from the selected service when adding a booking in the admin
- Fixed the vendor form failing to open when adding a new vendor
- Fixed shortcode settings in the admin not matching what the page displays
- Fixed blog sidebar widgets not showing
- Fixed radio fields rendering incorrectly with blank options or custom theme classes
- Fixed contact form custom fields: dropdown options box, field registration, and optional email
- Fixed base language name changing when two locales share the same code
- Fixed media library filter sending the wrong file type on mobile
- Fixed a finished upload batch clearing files from a later upload

## Version 1.0.1 - July 2026

- Added multi-vendor marketplace so vendors manage their own services, staff, and appointments
- Added a vendor dashboard for managing bookings and tracking earnings
- Added commission settings and a vendor earnings ledger
- Added vendor withdrawal requests with admin approval
- Added customer accounts with login to manage bookings
- Added a coming soon page with countdown timer and newsletter signup
- Improved translations across the booking system
- Improved theme performance by optimizing image assets
- Fixed cancelled appointment slots not freeing up for rebooking
- Fixed blocked customer accounts still being able to log in
- Fixed admin calendar tooltip display and auto-refresh behavior
- Fixed mobile language switcher layout and active state
- Fixed newsletter icon alignment when form validation fails

## Version 1.0.0 - July 7, 2026

### 🎉 Initial Release

We're excited to announce the first release of Velura - Spa, Beauty & Nail Salon Booking Theme for Botble CMS!

### ✨ Features

#### Homepage Variations
- 9 ready-made homepage presets (`Home 1` – `Home 9`)
- One-click install from the CMS installer or via sample data
- Distinct hero styles, section arrangements, and color moods for spas, beauty salons, and nail bars

#### Spa Booking System
- **Service Categories** to organize your treatment menu
- **Services** with pricing, duration, images, and rich descriptions
- **Packages** bundling multiple services at special prices
- **Memberships** with recurring pricing tiers
- **Staff / Specialist Profiles** to showcase your team
- **Appointment Booking** with a modern split-layout reservation form

#### Design & Functionality
- Built on Bootstrap 4.6 framework
- 100% responsive design
- Touch-friendly interface
- Elegant typography (Jost body + Rufina headings)
- RTL language support
- Multi-language ready
- SEO optimized structure
- Preloader, scroll animations, and lightbox gallery

#### Content Management
- Blog system for beauty tips and salon news
- Gallery management for treatment and ambiance photos
- Testimonials and client reviews
- Special offers and featured services
- FAQ accordion
- Contact section with map and contact form
- Newsletter integration

#### Technical Features
- Based on Botble CMS (Laravel framework)
- Powerful admin panel
- 18 drag-and-drop UI Block shortcodes
- Widget system (footer, footer bottom, info bar, blog sidebars)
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
Complete documentation available at: https://docs.botble.com/velura

### 🔧 Known Issues
- None at initial release

### 💬 Support
- Documentation: https://docs.botble.com/velura
- Support tickets: https://botble.ticksy.com
- Email: contact@botble.com

---

## Upgrade Guide

### From Fresh Installation

If this is your first installation of Velura, follow these steps:

1. Download the latest version from CodeCanyon
2. Extract the files to your web server
3. Follow the [installation guide](/velura/installation-web-interface)
4. Import sample data (optional)
5. Configure your spa & booking settings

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

1. Check the [documentation](https://docs.botble.com/velura)
2. Search existing support tickets
3. Create a new support ticket at https://botble.ticksy.com
4. Contact us at contact@botble.com

---

*Thank you for choosing Velura for your spa & beauty website needs! We're committed to providing regular updates and improvements.*
