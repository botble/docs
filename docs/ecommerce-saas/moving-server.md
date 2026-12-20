---
title: Moving to a new server
description: Move an Ecommerce SaaS platform to another server, or finish an install over a database you already imported, without running the setup wizard again.
---

# Moving to a new server

This page covers two situations:

- you are moving a running platform to a new server (new VPS, new panel, new host);
- you reinstalled the code, imported your existing database, and now the setup wizard stands in
  the way: `/admin` keeps sending you to `/install`, or the wizard returns **404** partway through.

You do **not** need the setup wizard in either case. The wizard creates a new, empty platform, but
your imported database already holds one. Copy the pieces below, mark the platform as installed,
and run the commands the wizard would have run.

## What to copy from the old server

| What | Where it lives | Why it matters |
| --- | --- | --- |
| Central database | the database named in `DB_DATABASE` | Stores list, domains, plans, subscriptions, operator accounts, platform settings |
| Every store database | `tenant_<store id>`, e.g. `tenant_acme` (prefix = `TENANCY_DB_PREFIX`) | Each store's products, orders, customers and settings. Without them a store opens with errors |
| Store files | `storage/tenants/` | Each store's uploads (product images, logos) when media is on the local disk |
| Central files | `storage/app/` | Uploads made on the central domain, such as landing-page branding |
| `.env` | project root | Database credentials, `CENTRAL_DOMAINS`, `APP_KEY`, mail and queue settings |

A one-command way to produce all of this is the script in [Backup and Restore](./backup-restore.md#a-daily-backup-script).

::: warning Keep the same `APP_KEY`
Use the `APP_KEY` from the old server's `.env`. Some values are stored encrypted with it (for example
webhook endpoint secrets), and a different key makes them unreadable. Everyone is also signed out.
:::

::: tip Store database names must not change
The platform finds a store's database by name: `TENANCY_DB_PREFIX` + store id. Import each dump
under the **same** name it had on the old server, and keep the same `TENANCY_DB_PREFIX`.
:::

## Step 1. Upload the code

Upload the same Ecommerce SaaS version the old server ran, or a newer one (Step 5 brings the
databases up to date). Extract it into the new site's folder.

The release zip contains a placeholder `.env`. Replace it with the `.env` from the old server, then
edit what changed on the new server, usually the database credentials:

```dotenv
APP_URL=https://your-domain.com
APP_KEY=base64:...the key from the old server...

CENTRAL_DOMAINS=your-domain.com

DB_HOST=127.0.0.1
DB_DATABASE=saas_central
DB_USERNAME=saas
DB_PASSWORD=...

TENANCY_DB_PREFIX=tenant_
```

`CENTRAL_DOMAINS` is the host your operator console and marketing site answer on, without
`http://`, comma-separated if there is more than one. **It must include the address you type in the
browser.** Every route is host-aware, so a host that is not listed is treated as an unknown store and
returns 404.

## Step 2. Import the databases

Create the central database and import it, then create and import every store database under its
original name:

```bash
mysql -e "CREATE DATABASE saas_central CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
mysql saas_central < central.sql

mysql -e "CREATE DATABASE tenant_acme CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
mysql tenant_acme < tenant_acme.sql
# ...repeat for every tenant_* dump
```

The database user in `.env` needs full rights on the central database, on every `tenant_*`
database, and `CREATE`/`DROP DATABASE` so new signups can get a database. See
[Troubleshooting: database grants](./troubleshooting.md#preflight-database-grants).

## Step 3. Copy the files

```bash
tar -xzf storage.tar.gz -C /path/to/app storage/tenants storage/app
```

Skip this if your media is on [cloud storage](./cloud-storage.md): the files are already in the bucket.

## Step 4. Mark the platform as installed {#skip-installer}

This is the step that stops `/admin` from redirecting to `/install`.

```bash
cd /path/to/app
rm -f storage/installing
date '+%F %T' > storage/installed
```

How the platform decides it is installed:

- if `storage/installed` exists, it is installed;
- otherwise, if `storage/installing` exists, a wizard run is in progress, and every page except
  `/install` redirects there;
- otherwise it is installed when the database already has Botble's `settings` table.

`storage/installing` is left behind whenever the wizard was started and not finished, for example
when you opened `/install` before importing your data. Deleting it and writing `storage/installed`
closes the wizard for good. The file's content does not matter, only that it exists.

## Step 5. Run what the wizard would have run

```bash
php artisan migrate --force                 # central database up to the current version
php artisan tenancy:migrate-tenants         # every store database up to the current version
php artisan tenancy:activate-plugins        # platform-wide plugin set
php artisan cms:publish:assets              # admin and console assets
php artisan tenancy:publish-theme-assets    # storefront themes -> public/themes
php artisan tenancy:repair-storage          # missing per-store storage folders
php artisan storage:link
php artisan optimize:clear
```

All of these are safe to run more than once. `migrate` and `tenancy:migrate-tenants` do nothing
when the databases are already current.

Make sure the web server user can write to `storage/`, `bootstrap/cache/` and `.env`. The user name
depends on your server (`www-data`, `nginx`, the panel's site user...):

```bash
chown -R www-data:www-data storage bootstrap/cache .env
```

Then check the result:

```bash
php artisan tenancy:preflight
```

Fix anything it reports as failed before you continue.

## Step 6. Queue worker, cron, DNS and TLS

These are tied to the server, so they never move with the files:

- start the queue worker and add the cron entry: [Queue worker and cron](./cronjob.md). Without a
  worker, new stores stay on "Preparing…";
- point the central domain **and** the wildcard `*.your-domain.com` at the new server's IP, and issue
  the certificates again: [Wildcard DNS and TLS](./installation-dns-tls.md). Store custom domains
  must point to the new IP as well.

## Step 7. Verify

- Open `https://your-domain.com/admin`: it should show the **operator** login, not the installer.
  Sign in with the operator account from the old server. If the password is lost, reset it:

  ```bash
  php artisan tenancy:operator-password you@example.com --activate
  ```

- **Operator console → Stores** lists every store.
- Open a store's storefront and admin, and check recent orders and images.
- `php artisan tenancy:migrate-tenants --pretend` reports nothing pending.

## Common problems

**`/admin` still opens the installer.** `storage/installing` still exists, or the web server cannot
read `storage/installed`. Check both files and their owner, then run `php artisan optimize:clear`.

**Every page returns 404.** The host in the address bar is not in `CENTRAL_DOMAINS`, or an old config
cache is still in use. Fix `.env`, then run `php artisan optimize:clear`.

**The wizard returned 404 halfway, after you imported data.** You do not need to finish it. Follow
[Step 4](#skip-installer) and Step 5 above.

**The console works but a store shows an error page.** That store's database was not imported, was
imported under another name, or the database user has no rights on it. Check that `tenant_<store id>`
exists, then run `php artisan tenancy:migrate-tenants --tenants=<store id>`.

**Storefronts render unstyled.** Run `php artisan tenancy:publish-theme-assets`.

**Store images are broken.** `storage/tenants/` was not copied, or is not readable by the web
server. Copy it, fix the owner, then run `php artisan tenancy:repair-storage`.

**A store subdomain opens the wrong site or shows a certificate warning.** Wildcard DNS or the
certificate still points to the old server. See [Wildcard DNS and TLS](./installation-dns-tls.md).

## Learn more

- [Backup and Restore](./backup-restore.md): what to back up, restoring one store
- [Installing from the browser](./installation-browser.md): what each wizard step does
- [Artisan commands](./commands.md): every command used on this page
- [Troubleshooting](./troubleshooting.md)
