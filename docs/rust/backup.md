---
title: Backup and restore
description: Back up and restore the database and uploads of a Botble Rust CMS site.
---

# Backup and restore

The Backup plugin saves the **database** and the **uploads folder** together. Backups are kept
in `storage/app/backup/<date>/` in the same format as Botble PHP's Backup plugin.

It uses the `mysqldump` and `mysql` programs when the server has them, and its own dump and
restore otherwise. If they are installed but not on `PATH`, set their folder in `.env`: `BACKUP_MYSQL_EXECUTE_PATH=/usr/local/mysql/bin`.

## In the admin

**Platform Administration › Backup**: create a backup, download its database or uploads,
restore it or delete it.

## From the console

```bash
./botble-rust cms:backup:create "before update" --description "0.1.0 to 0.1.1"
./botble-rust cms:backup:list
./botble-rust cms:backup:restore                          # the newest backup
./botble-rust cms:backup:restore --backup 2026-12-19-10-30-00
./botble-rust cms:backup:remove 2026-12-19-10-30-00 --force
```

## A nightly backup

```bash
# crontab of the site's user
30 2 * * * cd /var/www/example.com && ./botble-rust cms:backup:create nightly >> /dev/null 2>&1
```

Backups are not pruned for you: delete old ones (`cms:backup:remove`), and copy them **off the
server**. A backup that lives next to the site is lost with it.

## What a backup does not hold

- `.env` (database password, `APP_KEY`)
- `storage/.license`: after restoring a backup made before the license was activated, activate
  again ([License](./license.md))
- The program, `public/` and `resources/`: these come from the release

Keep a copy of `.env` somewhere safe.

## Restoring

Restoring replaces the whole database and the uploads folder with the backup's. Everything
added since the backup is lost. Signed-in users may have to sign in again.

::: tip
Before 0.1.1, uploaded files answered 404 after a restore until the program was restarted.
Update to 0.1.1 or later.
:::
