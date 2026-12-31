---
title: Differences from the PHP edition
description: What Botble Rust CMS does differently from Botble CMS (PHP), and what it does not have.
---

# Differences from the PHP edition

Botble Rust CMS follows Botble CMS screen by screen. This page lists where it differs.

## Not available

| Botble PHP | Botble Rust |
|---|---|
| Installing, uploading and updating plugins and themes from the admin | Plugins and themes are compiled into the program ([Plugins](./plugins.md)). |
| The marketplace, and plugins that are not [included](./plugins.md#included-plugins) | Not available. [List your plugins](./migrating-from-php.md#list-your-plugins-first) before you move a site. |
| Themes other than Ripple | Ripple only, or [a theme you add](./theme-development.md). |
| Ecommerce, real estate, job board and other product plugins | Not part of this product. For an online shop there are [Amerce Rust](/amerce-rust/) and [Martfury Rust](/martfury-rust/). |
| Hooks: `add_filter`, `add_action`, `do_action` | No hook system. A plugin extends the CMS through its manifest and the registry ([Adding a plugin](./plugin-development.md)). |
| `cms:make:*` generators, `cms:plugin:install-from-marketplace`, `cms:theme:assets:publish` | Nothing to generate or publish in a compiled program. |
| PostgreSQL, SQLite | MySQL 8.0.19+ and MariaDB 10.6+ only. |
| Shared hosting | A VPS is required. |

## Media

- **WebP is written lossless.** "Convert to WebP" keeps the WebP file only when it is smaller
  than the original.
- There is no "Image processing library" choice (GD or Imagick): images are processed by the
  program itself.
- AVIF files get no thumbnails.

## Languages

- The 43 bundled translations are installed out of the box. Adding a language downloads
  nothing.
- The public site has no visitor session: `/` does not return a visitor to the language they
  chose last.
- A URL with another language's slug redirects to the current language's URL.
- A new record is not copied into the other languages: it shows the default language's values
  until it is translated.

## Behaviour that is stricter on purpose

- **Permissions**: a user who is not a super user can grant or remove only the permissions they
  hold themselves, and can manage only users whose permissions they all hold.
- **Custom CSS/JS** for the admin panel can be saved only by super users.
- **Sign out** and "duplicate role" are POST requests with a CSRF token (links in Botble PHP).
- **Changing your password** ends your other sessions and keeps the current one.
- **Content is sanitized when it is printed** as well as when it is saved.
- **Shortcodes nothing renders are removed** from the page. Botble PHP prints them as text.
- **Absolute URLs always come from `APP_URL`**, never from the request's `Host` header.
- **Uploads** into a missing or trashed folder are refused.

## Times

Times are stored in UTC and shown in the site's time zone. This is why an imported PHP database
is converted once ([Migration guide](./migrating-from-php.md)) and cannot be shared with a PHP
install afterwards.

## Sessions and cache

- Only the admin panel and the account pages use a session. Public pages set no cookie, which
  is what lets them be cached.
- Sessions, cache, jobs and locks live in the database by default (`sessions`, `cache`, `jobs`
  tables). Botble PHP uses files by default.

## The same

Everything else is meant to behave as in Botble PHP: the admin screens, tables, forms, roles,
email templates, shortcodes, widgets, menus, theme options, sitemap, SEO, the REST API
(switched on in **Settings › API**), and the plugins listed in [Plugins](./plugins.md). If you
find a difference that is not on this page, please report it.
