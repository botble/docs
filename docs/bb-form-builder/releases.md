# Release Notes

This page contains the release notes for BB Form Builder, detailing the changes and improvements in each version.

## Version 1.2.19 – December 2026

- Fixed Forms &gt; Create showing an error page on sites whose admin email setting holds a list (sites installed with demo data and Ecommerce SaaS stores)
- The Send Email action now pre-fills "To" with plain admin email addresses instead of ["..."]

## Version 1.2.18 – December 2026

- **Ready for Botble Ecommerce SaaS** – The plugin can be licensed once from the platform's operator console (Console > Add-ons), and stores no longer see the licence page.
- **Licence page for super admins only** – The separate "License" permission was removed from roles; only super admins can open the licence page.
- **API Webhook action** – Endpoint URLs must start with http:// or https://, and redirects returned by the endpoint are no longer followed. On a multi-store platform, private network addresses are refused when the form is saved and before each call.
- **Mailchimp** – An API key whose data centre suffix is not valid (for example `us21`) is treated as not configured.

## Version 1.2.17 – November 2026

- Improved accessibility: every form field label is now linked to its input, so screen readers announce each field and clicking a label focuses the field
- A required checkbox with a single option (for example a terms or declaration box) is now checked in the browser before the form is sent
- The math captcha label is now linked to its answer field

## Version 1.2.16 – November 2026

- Fixed required fields not being checked on the server, so a direct request could save an empty submission and send its notification email
- Fixed the phone number field stylesheet not loading on newer Botble CMS versions
- Fixed the math captcha answer being stored with form submissions

## Version 1.2.15 – September 2026

- Fixed the view button showing for users without permission to list forms and submissions

## Version 1.2.14 – July 2026

- New forms now start with the Save to Database action already added, so submissions are stored and listed under Submissions without any extra setup.
- Multi-step forms no longer jump back to step 1 after a successful submission. The steps are hidden and the thank you message stays on screen.

## Version 1.2.11 – June 2026

- Conditional multi-step forms now hide inactive branch steps instead of greying them out, and renumber the remaining steps so each path reads Step 1, 2, 3 with no gaps in the numbering.
- Fixed the step indicator briefly showing all branches when a multi-step form is reset.

## Version 1.2.10 – May 2026

- Fixed reCAPTCHA not rendering on standalone form page (/form/{code}) — the Google API script is now injected correctly so the widget appears as configured.
- Added a self-healing safeguard for activation: if a previous broken state left orphan tables behind, activation now recovers cleanly without manual database edits.

## Version 1.2.8 – May 2026

- Fixed plugin activation error "Base table fb_forms already exists" when re-activating after a previous deactivation.
- Made migrations idempotent so the plugin can be safely re-activated without manually dropping tables.

## Version 1.2.7 – May 2026

- Fixed conditional panels blocking submission when required fields inside skipped panels were still validated
- Fixed JsonEncodingException on form submissions containing malformed UTF-8 input

## Version 1.2.6 – April 2026

- Added popup auto-close after form submission with configurable delay
- Added option to hide popup form for returning visitors after they submit
- Added URL targeting rules to auto-display popup forms on matching pages

## Version 1.2.5 – March 2026

- Upgraded to Laravel 13
- Improved caching and database performance
- Improved overall stability and compatibility

## Version 1.2.4 – January 2026

- Added autoresponder action for form submissions with option to include submission details.
- Added Mailchimp/GetResponse tags support for autoresponder.
- Added duplicate form feature.
- Added button label and custom CSS settings for forms.
- Added default values for API webhook and Email actions.
- Added translation support for HTML content, radio/checkbox options, tags & autoresponder.
- Improved form appearance settings.
- Fixed captcha not showing in non-English languages.
- Fixed permissions and prevented field duplication issues.
- Fixed errors on older sites not updated to latest version.

## Version 1.2.0 – December 2025

- Fix compatible issues, support old Botble versions
- Improve embed instructions
- Add import/export from JSON for form builder
- Add option to store current URL when submitting form from a page
- Fix dark mode and RTL style

## Version 1.1.0 – December 2025

### New Features

- **Autoresponder: Include Submission Details** – New option to automatically send customers a copy of their submitted form data. When enabled, the autoresponder email includes a formatted list of all submitted fields with their values.

## Version 1.0.0 – December 2025

### Initial Release

First release of BB Form Builder.
