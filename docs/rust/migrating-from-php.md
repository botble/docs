---
title: Migrating from Botble PHP
description: Move a Botble CMS (PHP) site to Botble Rust CMS with its content, users, media and URLs.
---

# Migrating from Botble PHP

Botble Rust CMS reads the Botble PHP database as it is: same tables, same columns, same admin
and public URLs. You copy the database and the uploads, run two commands and start the program.

::: danger The move is one way
After the import the database belongs to Botble Rust CMS (times are converted to UTC). The PHP
site and the Rust site **cannot share one database**. Always work on a **copy** and keep the PHP
site and its backup until you are happy with the result.
:::

## Check first

| Question | If not |
|---|---|
| Is the site on the **Ripple** theme? | Another theme's design does not come over: the site renders with Ripple. |
| Does it use only the plugins that ship with Botble CMS? | Every other plugin's features are missing after the move. [List your plugins first](#list-your-plugins-first). |
| Was content translated with **Language Advanced**? | Translations made with the Language plugin alone (one copy of each page per language) show up as separate records. |
| Are the ids in the database numbers? They are, unless the PHP site's `.env` has `CMS_USING_UUIDS_FOR_ID=true` or `CMS_USING_ULIDS_FOR_ID=true`. | The site cannot be moved: the import refuses UUID and ULID ids. |
| Does the new server have **MySQL 8.0.19 or newer**, or **MariaDB 10.6 or newer**? `SELECT VERSION();` shows it. | Update the database server first. The PHP edition also runs on older ones, the Rust edition does not. |
| Does the PHP site hash passwords with **bcrypt**, the default? It does, unless its `.env` has `HASH_DRIVER=argon` or `HASH_DRIVER=argon2id`. | Nobody can sign in with their old password. Set a new one for an admin with `./botble-rust user:password <username-or-email>`; everyone else uses "Lost password". |
| Do you run your own VPS? | Shared hosting cannot run the Rust edition. |

Read [Differences from the PHP edition](./differences-from-php.md) for the full picture.

## List your plugins first

Only the features of the original Botble CMS come over: the core and its
[included plugins](./plugins.md#included-plugins). Any other plugin is PHP code and does not run
in the Rust edition, whether it was installed from
[marketplace.botble.com](https://marketplace.botble.com), bought elsewhere, written for your site
or shipped with another Botble product (ads, newsletter, FAQ, ecommerce...). Without them the
site goes back to what the original Botble CMS does.

1. On the PHP site open **Admin › Plugins › Installed Plugins**, or run:

   ```bash
   php artisan cms:plugin:list
   ```

2. Compare the active plugins with the included ones, by id (the `Alias` column of the command).
   Also note any code that was changed in the core, the theme or a bundled plugin.
3. For everything that is not included, decide before you move:
   - **You can do without it**: go ahead. Its data stays in the database, unread.
   - **You need it**: stay on the PHP edition until a Rust version exists, or have it
     [written again in Rust](./plugin-development.md), by your developer or as paid custom work
     ([contact@botble.com](mailto:contact@botble.com)).

## Before you start

1. **Update the PHP site to the latest Botble CMS** (Admin › Platform Administration › System
   Updater). The import refuses an older database and names the migrations it lacks. No schema
   upgrade is done on the Rust side.
2. Note the **time zone of the PHP host's MySQL server**:

   ```sql
   SELECT @@global.time_zone, @@system_time_zone;
   ```

   | The server answers | Use in step 6 |
   |---|---|
   | `+00:00`, or `SYSTEM` with `UTC` | `+00:00` |
   | A fixed difference to UTC: `+07:00`, or `SYSTEM` with `+07` | `+07:00` |
   | A zone with summer time: `SYSTEM` with `CET`, `CEST`, `EST` or `EDT`, for example | The name of the zone with its city: `Europe/Berlin`, `America/New_York` |

   In a zone with summer time the difference to UTC changes twice a year. With a fixed difference such as `+01:00`,
   the times of one half of the year would come out one hour off. A short name such as `EST` is wrong too.
   `timedatectl` on the old server shows the name with the city.

   Note the site's own time zone too (Admin › Settings › General).
3. Put the PHP site in **maintenance mode** (`php artisan down`), so nothing changes while you
   copy.
4. **Back up** the PHP database and the uploads in `public/storage`.

## Steps

### 1. Install the Rust program, without installing a site

Follow [Installation](./installation.md), step 1 only: the program, `public/`, `resources/` and
an empty `storage/` in a folder. Do not run the installer.

### 2. Copy the database

Create a new database (MySQL 8.0.19+ or MariaDB 10.6+, `utf8mb4`) and load the PHP site's dump into it:

```bash
mysqldump -u root -p php_database > botble-php.sql
mysql -u root -p -e "CREATE DATABASE botble_rust CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
mysql -u root -p botble_rust < botble-php.sql
```

::: warning
The database name must start with `botble_rust` (`botble_rust_example` is fine). The import in
step 6 refuses any other name, so that it can never convert the PHP site's own database.
:::

### 3. Write `.env`

```bash
cp .env.example .env
./botble-rust key:generate
```

Then set in `.env`:

```ini
APP_ENV=production
APP_DEBUG=false
APP_URL=https://example.com
DATABASE_URL=mysql://user:password@127.0.0.1:3306/botble_rust   # mariadb:// on MariaDB
TRUSTED_PROXIES=127.0.0.1
CMS_ENABLE_INSTALLER=false
# ADMIN_DIR=...   only if the PHP site's admin prefix was not "admin"
```

The PHP site's `APP_KEY` is not needed: a new one is fine.

### 4. Copy the uploads

The PHP site's `public/storage` folder goes to the Rust site's `storage/app/public`. Keep the slash
after `public/storage/`: it copies the files even when that folder is a symlink.

```bash
rsync -a /path/to/php-site/public/storage/ /var/www/example.com/storage/app/public/
```

Thumbnails come along. Nothing is regenerated.

### 5. Add Botble Rust's own tables

```bash
./botble-rust migrate --force
```

Botble's tables are skipped because they exist. The session, cache, job and lock tables the
program needs are added.

### 6. Convert the times to UTC

```bash
./botble-rust botble:import-legacy --source-server-zone +07:00
```

Use the MySQL server zone you noted (`+00:00` on most servers), for example `+07:00` or `Europe/Berlin`.

::: warning Versions up to 0.1.4
They take only a fixed difference such as `+07:00`, not a name, and use it for every column. If the old server is not on
UTC, use a newer version for the import.
:::

The zone counts only for the columns that the old server had moved to UTC (type `TIMESTAMP`). Columns of the type
`DATETIME` hold the time as the PHP site wrote it, and are read that way.

The command asks for confirmation (`--force` skips the question) and marks each table it converts, so running it
again does nothing:

```
Converted 451 values from `Asia/Ho_Chi_Minh` to UTC in: users, roles, ..., posts, categories, tags, menus, widgets
```

If it stops with a list of missing migrations, the PHP site was not up to date: go back, update
it, and copy the database again.

### 7. Start and sign in

Set the site up as a service behind nginx ([Running on a server](./deployment.md)) and open it
at the address in `APP_URL`: the program answers only at that host. To test before the domain
moves, point the domain at the new server in your own computer's `hosts` file.

Sign in at `/admin` with your **PHP admin account**: bcrypt passwords, the default in Botble PHP, work as they are.

### 8. Enter again

A few things are not in the database:

- **License**: activate it on the Rust site ([License](./license.md)).
- **Mail** settings and other secrets that lived in the PHP `.env`.
- **Cron**: replace the PHP crontab line with the Rust scheduler ([Scheduled tasks](./cronjob.md)).

## What comes over

- Users, roles and permissions, user preferences. Everyone signs in again (sessions and
  "remember me" do not come over).
- Media files and folders, with their thumbnails.
- Settings, theme options (Ripple's and the shared ones), custom CSS, JS and HTML.
- Pages, slugs and permalinks, SEO meta, menus and widgets. **URLs stay the same.**
- The blog: posts, categories, tags.
- The data of every plugin that ships with Botble CMS: contact, gallery, static blocks,
  comments, members, custom fields, audit and request logs. Plugins that were active stay
  active.
- Languages and Language Advanced: languages and their settings, each language's menus,
  widgets and theme options, translated content and **translated URLs**, SEO meta per language.

## What does not

- **Other themes.** A site on another theme renders with Ripple. Its options and widgets stay
  stored under the old theme's name; `./botble-rust theme:activate ripple` copies the ones Ripple
  can use.
- **Plugins that are not part of Botble CMS itself** (ecommerce, marketplace, third-party
  plugins). Their tables stay in the database untouched and nothing reads them. Their
  shortcodes print nothing and their widgets are skipped.
- **Content translated without Language Advanced.**
- **PHP customisations**: code in your theme's `functions.php`, hooks, custom plugins. They do
  not run in the Rust edition and have to be [written again in Rust](./plugin-development.md).

## Verify

- [ ] The home page, a post, a category and a page open at their old URLs
- [ ] Images show (if not: step 4, or your nginx static-file rule: see [Troubleshooting](./troubleshooting.md))
- [ ] Each language's home page opens
- [ ] You can sign in and save a post
- [ ] Dates of posts are right (if they are off by some hours: the zone in step 6 was wrong;
      restore the copy and run the import again)
- [ ] **Platform Administration › Cronjob** shows "working"

## Going back

Nothing was changed on the PHP side: point the domain back to the PHP site and take it out of
maintenance mode (`php artisan up`).
