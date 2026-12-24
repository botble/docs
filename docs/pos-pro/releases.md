# Release Notes

This page contains the release notes for POS Pro, detailing the changes and improvements in each version.

## Version 1.2.23 – December 2026

- Fixed card reader payments (Stripe Terminal) failing on stores with the latest Stripe version

## Version 1.2.22 – November 2026

- Improved POS stock handling so in-store and online orders never overwrite each other
- Improved POS refunds: no duplicates, never above the amount paid, and split-payment cash refunds
- Improved register cash totals per cashier and for split payments
- Improved POS pickup orders to send invoices, webhooks and review emails on completion
- Improved vendor POS earnings, commissions, refunds and cash drawer totals
- Improved vendor POS security for registers and card readers

## Version 1.2.21 – October 2026

- Added compatibility with Botble Ecommerce SaaS: the licence is managed once by the platform, and stores no longer see licence screens
- Fixed choosing a product variation adding its parent product to the POS cart
- Fixed the POS cart getting out of sync with the session
- Fixed an extra "undefined" message appearing with POS errors
- Fixed POS orders not being sent to the local device when a queue worker is running

## Version 1.2.20 – September 2026

- Improved plugin removal to fully clean up all POS data it created
- Fixed activation failing with a database error when the plugin was previously removed

## Version 1.2.19 – September 2026

- Improved checkout speed when linking a customer to an order
- Improved error reporting when a selected customer fails to save to the cart
- Fixed in-store (pickup) orders showing Guest instead of the selected customer
- Fixed customer name showing as Guest on refund lookup and refund receipts
- Fixed customer names with special characters breaking the customer info display

## Version 1.2.18 – September 2026

- Improved POS translations with complete language coverage

## Version 1.2.16 – May 2026

- Fixed a checkout error ("parsererror") that could prevent an order from completing and the receipt from printing in the POS — orders now finalize reliably regardless of mail server speed

## Version 1.2.15 – May 2026

- Fixed a "Call to a member function hasPermission() on null" crash in the POS layout when the admin session expired mid-request or when accessing the vendor POS panel
- Fixed receipts showing the cashier name as "N/A" on the vendor POS — the logged-in vendor's name is now displayed correctly on screen receipts, multi-order receipts, and print receipts

## Version 1.2.14 – May 2026

- Fixed POS checkout sometimes showing a 60-second timeout error on hosts with slow SMTP even though the order had saved successfully
- Improved checkout speed by deferring invoice PDF generation and the order confirmation email to run after the HTTP response is flushed, so checkout returns in under 1 second regardless of mail server speed
- Fixed vendor (multi-vendor marketplace) checkout holding the database transaction open during slow email sends, which could result in duplicated or rolled-back orders

## Version 1.2.12 – May 2026

- Fixed customers created at checkout still recording orders as Guest by linking the new customer to the cart server-session atomically

## Version 1.2.11 – April 2026

- Improved POS product grid to prevent duplicate cards in edge cases
- Fixed newly-created customers defaulting to Guest at checkout instead of syncing to cart
- Fixed orphan order products and addresses appearing under freshly-created orders
- Fixed barcode scanner not respecting the active cart slot or refreshing the sidebar
- Fixed bank transfer orders missing from POS Orders list and showing without label

## Version 1.2.10 – April 2026

- Added payment method breakdown to register closing and reports
- Fixed order completion error caused by missing payment method column on orders table
- Fixed duplicate products appearing in the POS grid on scroll
- Fixed tax calculation for order products with discount ratio
- Fixed tender type display in report breakdown

## Version 1.2.6 – March 2026

- Upgraded to Laravel 13
- Improved caching and database performance
- Improved overall stability and compatibility

## Version 1.2.5 – January 2026

- Implement complete refund system with approval workflow
- Fix currency switcher
- Add missing translations
- Improve UI and performance

## Version 1.2.4 – December 2025

- Split payments: pay with multiple methods (Card, Cash, Bank Transfer...) in one transaction
- Stripe Terminal integration for in-person card payments with reader management
- Vendor POS: Stripe Terminal, register history, order slots, and customer display support
- Redesigned checkout modal with improved dark mode support
- Empty state for products section
- Enhanced receipts for multi-payment transactions
- Added/improved translations
- Various bug fixes and stability improvements

## Version 1.2.3 – December 2025

- Multiple order tabs - serve multiple customers at the same time
- Cash register management - open/close registers, track daily cash flow
- Thermal printer support (58mm and 80mm widths)
- Multiple order receipts - print combined receipts for batch orders
- Improved receipt design
- Pickup orders auto-complete with Delivered status
- Built-in calculator and clock on POS screen
- Cash payment with change calculation and quick cash buttons
- Clear cart confirmation dialog to prevent accidental deletion
- Customer management view

## Version 1.2.2 – December 2025

- Added POS access for vendors directly from their dashboard
- Added option to enable/disable POS for specific vendors
- Added sales report page to track POS performance
- Fixed tax calculation when product prices include taxes
- Fixed discount amount calculation when creating orders
- Fixed checkout process issues
- Fixed permissions issue for POS access
- Fixed order address handling
- Fixed product status display
- Fixed issues when Marketplace plugin is not activated
- Improved barcode scanner functionality
- Improved license activation process

## Version 1.2.1 – November 2025

- Fully translated to 40+ languages: Arabic, Bengali, Chinese, Dutch, French, German, Hindi, Italian, Japanese, Korean, Persian, Portuguese, Russian, Spanish, Turkish, Vietnamese and more
- Improve UI in RTL language and mobile screen

## Version 1.2.0 – September 2025

- Support multivendor feature: separate POS order by each vendor
- Fixed UI issues on mobile devices
- Fixed some translation issues
- Improved receipt page UI
- Improved performance, make some database queries more efficient
- Make it compatible with latest version of Botble Ecommerce scripts

## Version 1.0.1 – May 22, 2025

### New Features
- **Barcode Scanner**: Added support for both camera-based scanning and hardware barcode scanners
  - Scan products quickly using your device's camera
  - Compatible with USB barcode scanners
  - Supports multiple barcode formats (1D and 2D)
- **Product Visibility Control**: Added option to hide specific products from POS
  - New checkbox in product form to control visibility in POS interface
  - Allows merchants to have products visible on website but not in POS (or vice versa)

### Improvements
- **Enhanced UI**: Various improvements to the user interface
  - Better spacing and alignment of elements
  - Improved visual hierarchy
  - More consistent styling throughout the application

### Bug Fixes
- **Responsive Design**: Fixed issues with layout on mobile devices
  - Properly adapts to different screen sizes
  - Improved touch targets for better mobile usability
  - Fixed overlapping elements on small screens

## Version 1.0.0 – May, 2025

### Initial Release
- **Core POS Functionality**:
  - Product browsing and searching
  - Cart management
  - Customer selection and creation
  - Order processing
  - Payment handling (Cash, Card, Other)
  - Receipt generation and printing

- **E-commerce Integration**:
  - Seamless integration with Botble E-commerce plugin
  - Shared product catalog
  - Unified inventory management
  - Consistent pricing across channels

- **User Experience Features**:
  - Dark mode support for reduced eye strain
  - Full screen mode for distraction-free operation
  - Responsive design for various screen sizes

- **Internationalization**:
  - Multi-language support
  - In-app language switcher for quick language changes
  - Support for RTL languages
