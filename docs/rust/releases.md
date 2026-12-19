---
title: Release Notes
description: What changed in each Botble Rust CMS release.
---

# Release Notes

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
