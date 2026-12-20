---
title: Moving to a new server
description: Move an Ecommerce SaaS platform to another server, or finish an install over a database you already imported, without running the setup wizard again.
---

# Moving to a new server

This page covers two situations:

- you are moving a running platform to a new server (new VPS, new panel, new host);
- you reinstalled the code, imported your existing database, and now the setup wizard stands in
  the way: `/admin` keeps sending you to `/install`, or the wizard returns **404** partway through.

You do **not** need to go through the whole setup wizard. Copy the pieces below, then finish with
**one command** (`php artisan tenancy:finish-install`) or let the wizard recognise your data and
offer **Finish with this data**. Both keep your stores, plans and operator accounts as they are.

::: info Version
`tenancy:finish-install` and **Finish with this data** ship with Ecommerce SaaS **1.0.5**. On
1.0.4 and earlier, use the [manual steps](#manual-steps) instead.
:::

## What to copy from the old server

| What | Where it lives | Why it matters |
| --- | --- | --- |
| Central database | the database named in `DB_DATABASE` | Stores list, domains, plans, subscriptions, operator accounts, platform settings |
| Every store database | `tenant_<store id>`, e.g. `tenant_acme` (prefix = `TENANCY_DB_PREFIX`) | Each store's products, orders, customers and settings. Without them a store opens with errors |
| Store files | `storage/tenants/` | Each store's uploads (product images, logos) when media is on the local disk |
| Central uploads | `public/storage/` (or `storage/app/public/` when `public/storage` is a symlink) | Files uploaded on the central domain: landing-page logo, favicon, social image |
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

Upload the same Ecommerce SaaS version the old server ran, or a newer one (Step 4 brings the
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
tar -xzf storage.tar.gz -C /path/to/app storage/tenants public/storage
```

If `public/storage` on the old server was a symlink, archive it with `tar -h` so the files behind
it are copied, not the link. An older backup that holds `storage/app` instead: extract
`storage/tenants storage/app`, then move `storage/app/public` to `public/storage`.

Skip this if your media is on [cloud storage](./cloud-storage.md): the files are already in the bucket.

## Step 4. Finish the install {#skip-installer}

### From the command line (recommended)

```bash
cd /path/to/app
php artisan tenancy:finish-install
```

It checks `APP_KEY`, the database connection and that the database really holds a platform, then:

- stops if `APP_KEY` cannot decrypt a stored webhook secret, a sign that it is not the old
  server's key (copy the old key, or pass `--force` to continue anyway). With no webhook endpoints
  there is nothing to test, so keeping the old key is still up to you;
- adds the `APP_URL` host to `CENTRAL_DOMAINS` if it is missing (it asks first; pass
  `--domain=your-domain.com` to choose the host without a prompt). The host is added after your
  existing domains, so the first one, which store addresses use, stays first;
- lists store databases that are missing on this server and skips those stores (import them,
  then run the command again);
- updates the central database (core, control plane and plugins), activates the platform plugins,
  then updates every store database;
- publishes theme assets, recreates missing store storage folders, checks `public/storage`;
- runs the preflight check and closes the setup wizard for good;
- when every step succeeded, prints the console address and what is left to do.

It is safe to run again: when a step fails, fix the cause it prints and run the command again.

### From the browser

Open `https://your-domain.com/install` and enter the **same database details** as in `.env`.
When the database already holds a platform, the wizard skips the account and licence screens and
shows how many stores and operator accounts it found. Check the domain and choose
**Finish with this data**: the wizard runs the same steps as the command above, then shows the
results, the queue and cron lines to add, and a link to the operator console. If a step fails,
the setup stays open and **Retry** runs the steps again.

::: warning The browser path rewrites `.env`
The wizard's database step builds a new `.env` from `.env.example`, so your mail, cache, queue and
`TENANCY_*` settings are reset, and a new `APP_KEY` is generated unless the old one was already in
`.env`. If you still have the old `.env`, the command line is the better path. Otherwise copy
those settings back afterwards. With more than 25 stores the wizard suggests the command line too,
because a browser request can time out.
:::

::: tip Already halfway through the wizard?
If you imported the database after starting the wizard, carry on to the **Control-plane domain**
step: the same **Finish with this data** offer appears there. If the wizard keeps returning 404 or
sending you back, run the command instead.
:::

Make sure the web server user can write to `storage/`, `bootstrap/cache/` and `.env`. The user name
depends on your server (`www-data`, `nginx`, the panel's site user...):

```bash
chown -R www-data:www-data storage bootstrap/cache .env
```

### Manual steps (1.0.4 and earlier) {#manual-steps}

Mark the platform as installed, so `/admin` stops redirecting to `/install`:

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
when you opened `/install` before importing your data. The content of `storage/installed` does not
matter, only that it exists.

Then run what the wizard would have run:

```bash
php artisan migrate --force                 # central database up to the current version
php artisan tenancy:activate-plugins        # platform-wide plugin set
php artisan tenancy:migrate-tenants         # every store database up to the current version
php artisan tenancy:publish-theme-assets    # storefront themes -> public/themes
php artisan tenancy:repair-storage          # missing per-store storage folders
php artisan optimize:clear
php artisan tenancy:preflight
```

All of these are safe to run more than once. Fix anything preflight reports as failed.

## Step 5. Queue worker, cron, DNS and TLS

These are tied to the server, so they never move with the files:

- start the queue worker and add the cron entry: [Queue worker and cron](./cronjob.md). Without a
  worker, new stores stay on "Preparing…";
- point the central domain **and** the wildcard `*.your-domain.com` at the new server's IP, and issue
  the certificates again: [Wildcard DNS and TLS](./installation-dns-tls.md). Store custom domains
  must point to the new IP as well.

## Step 6. Verify

- Open `https://your-domain.com/admin`: it should show the **operator** login, not the installer.
  Sign in with the operator account from the old server. If the password is lost, reset it:

  ```bash
  php artisan tenancy:operator-password you@example.com --activate
  ```

- **Operator console → Stores** lists every store.
- Open a store's storefront and admin, and check recent orders and images.
- `php artisan tenancy:migrate-tenants --pretend` reports nothing pending.

## Common problems

**`/admin` still opens the installer.** The install was never finished on this server. Run
`php artisan tenancy:finish-install` (or, before 1.0.5, the [manual steps](#manual-steps)). If it
persists, the web server cannot read `storage/installed`: check its owner.

**Every page returns 404.** The host in the address bar is not in `CENTRAL_DOMAINS`, or an old config
cache is still in use. Fix `.env`, then run `php artisan optimize:clear`.

**The wizard returned 404 halfway, after you imported data.** You do not need to finish it: run
`php artisan tenancy:finish-install`, or see [Step 4](#skip-installer).

**The console works but a store shows an error page.** That store's database was not imported, was
imported under another name, or the database user has no rights on it. Check that `tenant_<store id>`
exists, then run `php artisan tenancy:migrate-tenants --tenants=<store id>`.

**Storefronts render unstyled.** Run `php artisan tenancy:publish-theme-assets`.

**Store images are broken.** `storage/tenants/` was not copied, or is not readable by the web
server. Copy it, fix the owner, then run `php artisan tenancy:repair-storage`. For the landing-page
logo and favicon, copy `public/storage/`.

**A store subdomain opens the wrong site or shows a certificate warning.** Wildcard DNS or the
certificate still points to the old server. See [Wildcard DNS and TLS](./installation-dns-tls.md).

## Learn more

- [Backup and Restore](./backup-restore.md): what to back up, restoring one store
- [Installing from the browser](./installation-browser.md): what each wizard step does
- [Artisan commands](./commands.md#tenancy-finish-install): every command used on this page
- [Troubleshooting](./troubleshooting.md)
