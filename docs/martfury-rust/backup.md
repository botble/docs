---
title: Backup and restore
description: Back up and restore the database and uploads of a Martfury Rust site.
---

# Backup and restore

The Backup plugin saves the **database** and the **uploads folder** together. Backups are kept
in `storage/app/backup/<date>/` in the same format as the PHP edition's Backup plugin.

It uses the `mysqldump` and `mysql` programs when the server has them, and its own dump and
restore otherwise. If they are installed but not on `PATH`, set their folder in `.env`: `BACKUP_MYSQL_EXECUTE_PATH=/usr/local/mysql/bin`.

## In the admin

**Platform Administration › Backup**: create a backup, download its database or uploads,
restore it or delete it.

## From the console

```bash
./martfury-rust cms:backup:create "before update" --description "before the new version"
./martfury-rust cms:backup:list
./martfury-rust cms:backup:restore                          # the newest backup
./martfury-rust cms:backup:restore --backup 2026-12-19-10-30-00
./martfury-rust cms:backup:remove 2026-12-19-10-30-00 --force
```

For a site with many uploads, save the database alone and copy the uploads yourself:

```bash
./martfury-rust cms:backup:create nightly --only-db
```

When the uploads cannot be archived (a full disk, a folder the program may not read), the backup of the database is
kept, the command says so and ends with an error, so that cron or your monitoring notices.

## A nightly backup

```bash
# crontab of the site's user
30 2 * * * cd /var/www/example.com && ./martfury-rust cms:backup:create nightly > /dev/null
```

What goes wrong is printed, and cron mails it to the user (set `MAILTO`).

Backups are not pruned for you: delete old ones (`cms:backup:remove`), and copy them **off the
server**. A backup that lives next to the site is lost with it.

## What a backup does not hold

- `.env` (database password, `APP_KEY`)
- `storage/.license`: after restoring a backup made before the license was activated, activate
  again ([License](./license.md))
- Private files under `storage/app`, outside the uploads folder: digital product files, payment
  proofs, vendor documents, and the invoice, label and email templates you edited. **Copy
  `storage/app` yourself**, for example with `rsync`.
- The program, `public/` and `resources/`: these come from the release

Keep a copy of `.env` somewhere safe.

## Restoring

Restoring replaces the whole database and the uploads folder with the backup's. Everything
added since the backup is lost. Signed-in users may have to sign in again.

::: warning
On a busy shop, put the time of the backup next to your last orders before you restore: orders
placed after the backup are gone from the shop, even those the customers have paid for.
:::
