---
title: Release Notes
description: What changed in each Botble Rust CMS release.
---

# Release Notes

## 0.1.4 - 2026-12-26

- The download includes the sources of the admin's and Ripple's JavaScript and styles, with their
  build, in `admin-assets/`
  ([how to change them](./building-from-source.md#change-the-admin-s-javascript-and-styles)).
- Push notifications for mobile apps through Firebase, in **Settings › API**.
- Theme options offer every Google font. The site serves the fonts itself.
- The import tool reads numbers and dates of Excel files as Botble CMS does, and warns when a file
  is in the old `.xls` format.
- Exported files import back unchanged.
- WebP thumbnails are much smaller. New uploads use the image quality setting.
- Ripple loads faster: images in the right size, and fonts loaded early.
- Security: the admin panel sends a strict Content-Security-Policy. A plugin of your own that prints
  an inline script in the admin must give it the page's nonce, and an outside script is blocked.
  `ADMIN_CSP=report-only` in `.env` only reports, `ADMIN_CSP=off` switches it off.
- Security: updated libraries (`serde_json`, `ammonia`) with published advisories.
- The activity log records sign-ins restored by "remember me" and after a password reset.
- Fixed: editing a shortcode, in the editor or the visual builder, keeps attributes its form does
  not show, and HTML inside a value.
- Fixed: two requests of one visitor at the same moment could answer 500.
- Fixed: a long restore of a backup could lose its lock.
- Fixed: a very long file name made an upload fail.
- Fixed: the service file in the deployment guide blocked email sent through sendmail.
- Many admin pages, forms and tables now match Botble CMS more closely.
- For theme and plugin developers: a theme can have its own routes, menu locations, icons and
  presets.

## 0.1.3 - 2026-12-22

- Fixed: a new site installed with the sample content now has it in all six languages. The
  0.1.2 download left out the Arabic, Vietnamese, French, Indonesian and Turkish texts, so those
  languages showed the English posts and menus. Sites that
  are already installed keep their content as it is.
- The member sign-in, registration and password reset forms have the button that shows the typed
  password, as in Botble CMS.
- For theme developers: a theme can print its own contact, gallery and map sections, and link to
  the blog page.

## 0.1.2 - 2026-12-22

- The download holds the ready-built programs, the full source code and this guide in one zip.
- The product now has the 17 plugins of Botble CMS. FAQ, Location, Newsletter, Note, RSS Feed,
  Simple Slider and Testimonial, which 0.1.1 also held, are no longer in it. Updating keeps their
  tables in the database, but their pages, widgets and shortcodes stop showing.
- The browser installer shows its buttons, step numbers and checkbox again: they were white on white.
- Child themes: a theme of your own can extend another one and replace only the views, options and
  translations it changes.
- For theme and plugin developers: a theme declares its own header, footer, sidebars and preloader,
  and plugins no longer assume Ripple ([Adding a theme](./theme-development.md)).
- The import from Botble PHP also converts the times in the tables of the included plugins.
- Removing a plugin's data is refused while another plugin that needs it still has data.

## 0.1.1 - 2026-12-19

- MariaDB 10.6+ is supported. The installer detects it and writes a `mariadb://` database
  address.
- Fixed: after restoring a backup, uploaded files answered 404 until the program was restarted.
- **Settings › Phone number**: default country.
- New console commands: `cms:mail:test`, `cms:data-synchronize:clear-chunks`.
- Demo mode fills the sign-in form with the demo account.
- The release includes the sample site's images.
- Admin assets match Botble CMS of 2026-12-18.

## 0.1.0 - 2026-12-18

First release: the Botble CMS core, the Ripple theme and the plugins that ship with Botble CMS,
on the Botble database schema.
