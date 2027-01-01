---
title: Configuration (.env)
description: The settings Shofy Rust reads from its .env file.
---

# Configuration (.env)

Settings live in `.env` in the site folder. The program reads the file when it starts:
**restart the service after a change**. A variable set in the service's environment (systemd,
Docker) wins over the file.

Most day-to-day settings (shop, payments, email, media, languages...) are in the admin panel. `.env` holds what the program needs before it can reach the database.

## Application

| Key | Default | Meaning |
|---|---|---|
| `APP_NAME` | `Shofy Rust` | Site name used where no setting gives one. |
| `APP_ENV` | `local` | `production` on a live shop. With any other value the payment gateways refuse live keys: see [Payments](#payments). |
| `APP_KEY` | | Encryption key. `./shofy-rust key:generate` writes one. Never change it on a live shop: encrypted customer tax IDs and links to digital downloads depend on it. |
| `APP_DEBUG` | `true` | `false` on a live site: error pages then show no details. |
| `APP_URL` | `http://localhost:8000` | The public address. Every absolute URL is built from it, and the program answers only at this host. |
| `ADMIN_DIR` | `admin` | The admin URL prefix. |
| `ADMIN_CSP` | `enforce` | Which scripts and styles the admin may run: its own and those with the page's nonce. `report-only` only reports the others in the browser console, `off` switches the policy off. |
| `TRUSTED_PROXIES` | | Comma-separated IPs or CIDRs of your proxies, for example `127.0.0.1` behind a local nginx. |

## Database {#database}

```ini
DB_CONNECTION=mysql
# MySQL 8
DATABASE_URL=mysql://user:password@127.0.0.1:3306/shofy
# MariaDB
DATABASE_URL=mariadb://user:password@127.0.0.1:3306/shofy
```

URL-encode special characters in the password (`@` is `%40`, `#` is `%23`).

::: danger MariaDB needs `mariadb://`
The scheme decides which SQL dialect is written. With `mysql://` on a MariaDB server, pages
answer **500** with "You have an error in your SQL syntax ... near 'as \`excluded\` on duplicate
key update'". The browser installer detects MariaDB and writes the right scheme. `DB_CONNECTION`
stays `mysql` in both cases.
:::

## Sessions, cache and queue

| Key | Default | Meaning |
|---|---|---|
| `SESSION_DRIVER` | `database` | Where admin sessions are kept. |
| `SESSION_LIFETIME` | `120` | Minutes. |
| `CACHE_STORE` | `database` | `database` or `redis`. |
| `QUEUE_CONNECTION` | `database` | `sync` runs jobs inside the request (no worker); `database`, `redis` or `sqs` need `queue:work`: see [Running on a server](./deployment.md#the-queue). |
| `REDIS_URL` | `redis://127.0.0.1:6379` | For the `redis` stores. |

## Mail

Set the mailer in **Settings › Email**. Until one is saved there, the shop sends through the server's
`sendmail`. For a test shop choose **Log**: emails go to the log and nothing is sent.

`MAIL_MAILER` counts only with `CMS_ENABLE_EMAIL_CONFIGURATION_FROM_ADMIN_PANEL=false`, which also
hides the mailer form.

## Media

| Key | Default | Meaning |
|---|---|---|
| `MEDIA_ROOT` | | Folder of uploaded files. Empty: `storage/app/public`. |
| `RV_MEDIA_MAX_UPLOAD_MB` | `64` | Largest upload. Keep nginx's `client_max_body_size` in step. |
| `RV_MEDIA_MAX_IMAGE_PIXELS` | `40000000` | Largest image (in pixels) the program will decode. |
| `BACKUP_MYSQL_EXECUTE_PATH` | | Folder of `mysqldump` and `mysql` when they are not on `PATH`. |

Cloud storage (S3, R2, DigitalOcean Spaces, Wasabi, BunnyCDN, Backblaze) is set in
**Settings › Media**.

The files of digital products go to the same storage. Customers always download them through the shop, never from the
storage itself. Who else can read them depends on the storage:

| Storage | Files of digital products |
|---|---|
| Amazon S3, DigitalOcean Spaces, Wasabi | Stored with a private right of their own, from 1.0.1 on. For files uploaded with 1.0.0 or moved from a PHP shop, run `./shofy-rust cms:ecommerce:private-digital-files` once. |
| Another S3-compatible storage | The shop asks for a private right. Some storages ignore that without an error, so check it as described below. |
| Cloudflare R2, Backblaze B2, BunnyCDN | Public when the bucket is public, because these have no rights for a single file. Their names end in a long random part, but whoever gets the address can open the file. |
| This server | Private. |

::: warning A bucket policy or a CDN can still show them
A bucket policy that lets everybody read the whole bucket, or a CDN with access of its own such as CloudFront, also opens
the private files. Leave the folder `ecommerce/digital-product-files` out of that policy. After you make old files
private, purge the cache of your CDN. The command names the files that everybody can still open.
For a new file, open its address in a private browser window: it must be refused.
The command needs an access key with the right to list the bucket.
:::

::: tip New Amazon S3 buckets
Amazon creates buckets with ACLs disabled. From 1.0.2 on, such a bucket takes pictures and other public files, and its
**bucket policy** must let everybody read them. It refuses the files of digital products, because they could not be kept
private there. To sell digital products, open **Permissions › Object Ownership** in the bucket, choose **ACLs enabled**,
and under **Block public access** allow public ACLs.
:::

## Payments {#payments}

| Key | Default | Meaning |
|---|---|---|
| `PAYMENT_SANDBOX_ONLY` | `false` | `true` makes the gateways refuse live keys and live mode, even in production. Useful for a test copy of your shop. |

::: warning
When `APP_ENV` is not `production`, live keys and live mode are always refused, whatever this key
says. A shop that takes real payments needs `APP_ENV=production`.
:::

The keys of the gateways are not in `.env`: enter them in **Payments › Payment methods**
([Payments](./payments.md)).

## Shop

| Key | Default | Meaning |
|---|---|---|
| `DISPLAY_BIG_MONEY_IN_MILLION_BILLION` | `false` | `true` shortens amounts of a million and more: `1.25 million` in place of `1,250,000`. |

## CMS switches

| Key | Default | Meaning |
|---|---|---|
| `CMS_ENABLE_INSTALLER` | `true` | The `/install` wizard. |
| `CMS_DEMO_MODE_ENABLED` | `false` | [Demo mode](./demo-mode.md). |
| `CMS_DEMO_ACCOUNT_USERNAME`, `CMS_DEMO_ACCOUNT_PASSWORD` | a sample account | The account demo mode fills the sign-in form with. Set your own. |
| `CMS_ENABLE_SYSTEM_UPDATER` | `true` | System Updater and the new-version notice. |
| `CMS_GET_STARTED_ENABLED` | `true` | The Get Started wizard after the first sign-in. |
| `CMS_THEME_ENABLE_CUSTOM_HTML_SHORTCODE` | `true` | The custom HTML shortcode. |
| `CMS_ENABLED_CLEANUP_DATABASE` | `false` | Lets **Platform Administration › Cleanup System** empty tables. |
| `CMS_HIDE_CLEANUP_SYSTEM_MENU` | `false` | Hides **Cleanup System**. |
| `CMS_HIDE_ACTIVATED_LICENSE_INFO` | `false` | Hides the license block in Settings › General once activated. |
| `CMS_LICENSE_STORAGE_METHOD` | `file` | `file` (`storage/.license`) or `database`, for hosts whose storage folder does not last. |
| `CMS_PAGE_CACHE_MODE` | | Server-side page cache: `off`, `on` or `shadow` (measures, serves nothing from the cache). When set it wins over the mode saved in **Settings › Cache**. |
| `CMS_PAGE_CACHE_TTL` | `600` | Seconds a stored page lives, used when **Settings › Cache** has no value. |
| `CMS_IFRAME_ALLOWED_URLS` | | Extra hosts allowed in embedded iframes. |
| `ENABLE_HTTP_SECURITY_HEADERS` | `true` | The security headers of **Platform Administration › Security Settings**. |
| `PUBLIC_SINGLE_ENDING_URL` | | URL ending of public pages, such as `html`, when the setting is empty. |

## License and updates

| Key | Meaning |
|---|---|
| `BOTBLE_LICENSE_API_KEY` | Leave unset. `none` asks for no license and switches the updater off. |
| `BOTBLE_UPDATE_PUBLIC_KEYS` | Leave unset. The keys releases must be signed with; `none` installs no update from the admin. |

See [License](./license.md) and [Updating](./updating.md).
