---
title: Updating
description: Update Martfury Rust with the System Updater, from the console or by hand.
---

# Updating

A licensed site updates itself. A release is downloaded from the license server, checked against
Botble's signature, and installed:

1. `public/` and `resources/` are replaced with the release's.
2. The program is replaced. The old one stays next to it as `martfury-rust.old`.
3. The database is migrated.
4. The program restarts.

`.env`, `storage/` (uploads, license, backups) and your content are not touched.

::: warning
[Back up](./backup.md) the database and uploads first.
:::

## In the admin

**Platform Administration › System Updater › Download & Install Update.** The dashboard shows a
notice when a new version is out. The program restarts itself in place, so this works under
systemd without anything else.

## From the console

```bash
./martfury-rust system:update            # asks before installing
./martfury-rust system:update --force    # no question (scripts, cron)
systemctl restart example.com example.com-scheduler example.com-queue
```

The console command does not restart the service: do it yourself.

## By hand

For a build of your own, or when the server cannot reach the license server:

```bash
systemctl stop example.com example.com-scheduler example.com-queue
# replace the program, public/ and resources/ with the new release's
./martfury-rust migrate --force
systemctl start example.com example.com-scheduler example.com-queue
```

## Going back

Stop the service, rename `martfury-rust.old` to `martfury-rust`, restore the backup you made before
the update, and start the service.

## When the updater is not there

Without an activated license the page opens but asks you to activate one first
([License](./license.md)). Other reasons:

- `CMS_DEMO_MODE_ENABLED=true`: demo sites do not update from the admin.
- `CMS_ENABLE_SYSTEM_UPDATER=false` or `BOTBLE_LICENSE_API_KEY=none` in `.env`.
- The program must be able to replace itself: the service user has to own the program and its
  folder.
