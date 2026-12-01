# Release Notes

This page contains the release notes for BB Form Builder, detailing the changes and improvements in each version.

## Version 1.2.18 – December 2026

- **Ready for Botble Ecommerce SaaS** – The plugin can be licensed once from the platform's operator console (Console > Add-ons), and stores no longer see the licence page.
- **Licence page for super admins only** – The separate "License" permission was removed from roles; only super admins can open the licence page.
- **API Webhook action** – Endpoint URLs must start with http:// or https://, and redirects returned by the endpoint are no longer followed. On a multi-store platform, private network addresses are refused when the form is saved and before each call.
- **Mailchimp** – An API key whose data centre suffix is not valid (for example `us21`) is treated as not configured.

## Version 1.1.0 – January 2026

### New Features

- **Autoresponder: Include Submission Details** – New option to automatically send customers a copy of their submitted form data. When enabled, the autoresponder email includes a formatted list of all submitted fields with their values.

## Version 1.0.0 – December 2025

### Initial Release

First release of BB Form Builder.
