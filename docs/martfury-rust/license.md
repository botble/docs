---
title: License
description: Activate, move and reset a Martfury Rust license.
---

# License

One license activates one production domain. Your own staging and development copies of that site
may run [without activation](#staging-and-development-copies). A license is activated with the
**username** and the **license code** from your license email.

## Activate

**In the admin:** sign in, open **Settings › General**, fill in the license block and press
**Activate license**.

**From the console:**

```bash
./martfury-rust license:activate --buyer "your-username" --purchase-code "your-license-code"
```

Without the options the command asks for both. `cms:license:activate` is the same command under
the name the PHP edition uses.

The license is stored in `storage/.license`. Keep the `storage/` folder when you redeploy. On a
host whose storage does not last, set `CMS_LICENSE_STORAGE_METHOD=database`.

## Without a license

Until a license is activated:

- The admin panel shows a reminder at the top of its pages and sends you to the license page.
  **Skip** on that page stops the sending for three days. The reminder stays.
- The [updater](./updating.md) shows new versions but cannot download them, neither in the admin nor
  from the console. You can still update by hand.

Everything else in the admin panel works, and the public site is not affected.

An activated license is checked against the license server once a week. When the server cannot
be reached, the license keeps counting as valid.

## Staging and development copies

Leave your staging and development copies without activation and press **Skip** when the license page
opens. Do not activate the license on a copy: `./martfury-rust license:activate` would free it from your
production domain. Update a copy [by hand](./updating.md#by-hand).

## Moving to another domain

Deactivate the license on the old site (**Settings › General › Deactivate license**), then
activate it on the new one. If the old site is gone, activate from the console on the new server:
`./martfury-rust license:activate` frees the license from the old domain first. The admin panel does
not do that. You can also reset the license from your account on the license site.

## Restoring a backup

A [backup](./backup.md) holds the database and the uploads, not `storage/.license`. After
restoring a backup that was made before the activation, activate again.
