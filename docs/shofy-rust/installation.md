---
title: Installation
description: Install Shofy Rust from a release, in the browser or from the console.
---

# Installation

Your download holds the ready-built program in `release/`, the source code in `source/` and this
guide in `docs/`. This page installs the release; to build your own, see
[Building from source](./building-from-source.md).

Moving a PHP shop over? Do step 1 only, then follow the [migration guide](./migrating-from-php.md).

The `release/` folder holds:

```
bin/linux-x86_64/shofy-rust      the program, one folder per platform
bin/linux-aarch64/shofy-rust
bin/macos-aarch64/shofy-rust
public/                          CSS, JavaScript, images and theme assets
resources/                       views and translations
database/sample/                 the five sample shops
database/seeders/                images and texts of the sample shops
.env.example                     settings template
```

## 1. Put the files in place

Unpack the download on the server. Create a folder for the shop and copy into it the program for
your platform, `public/`, `resources/`, `database/` and `.env.example`. In these commands,
`/path/to/download` is the folder you unpacked:

```bash
mkdir -p /var/www/example.com && cd /var/www/example.com
release=/path/to/download/release
cp "$release/bin/linux-x86_64/shofy-rust" .      # linux-aarch64 on an ARM server
cp -r "$release/public" "$release/resources" "$release/database" "$release/.env.example" .
chmod +x shofy-rust
mkdir -p storage
```

The folder then looks like this:

```
shofy-rust   public/   resources/   database/   storage/   .env.example
```

The user that runs the program must own the folder: it writes `.env`, `storage/` and, when it
updates itself, the program.

## 2. Create a database

```sql
CREATE DATABASE shofy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'shofy'@'localhost' IDENTIFIED BY 'a-strong-password';
GRANT ALL PRIVILEGES ON shofy.* TO 'shofy'@'localhost';
```

::: warning Use a new, empty database
Give the shop a database of its own. Do not install into a database that another application uses:
its tables can be replaced or deleted.
:::

## 3. Install

Choose one of the two ways. The browser is the easier one.

### In the browser {#in-the-browser}

Start the program:

```bash
./shofy-rust serve --host 0.0.0.0 --port 8000
```

Open `http://your-server:8000`. With no `.env` every page leads to `/install`:

| Step | What happens |
|---|---|
| Welcome | Pick the wizard's language. |
| Server Requirements | Checks that the program can write `.env` and `storage/`. |
| Environment Settings | Site title, URL and database. The connection is tried first; on failure nothing is written. Then `.env` is created with a new `APP_KEY` and **the program restarts itself**. The page reloads on its own. |
| Choose theme preset | Pick the look of your shop: Electronics, Beauty, Fashion, Grocery or Jewelry. You can [change it later](./presets.md). |
| Create account | The tables are created, the sample shop is added unless you untick it, and your account becomes the super user. The username has 4 to 30 characters, the password at least 6. |
| Installation Finished | **Go to admin dashboard** takes you to the sign-in page. |

![The preset step of the installer, with the five designs](./images/installer-preset.webp)

The sample shop has products, pages, menus, sliders and pictures in six languages: English,
Arabic, Vietnamese, French, Indonesian and Turkish.

::: danger The sample shop has demo customers
The browser installer gives its customer and vendor accounts random passwords. After
`cms:theme:preset-sample` from the console they have a password that everybody knows. Before your shop goes live,
delete them in **Ecommerce › Customers**, together with the sample reviews and stores.
:::

::: warning
Until the install is finished, the wizard is open to whoever reaches the address first. Finish
it right after starting the program, or install from the console instead.
:::

Good to know:

- Type the URL you will really use (`https://example.com`). After the install the program
  answers only at that host.
- On MariaDB the wizard writes a `mariadb://` database address. This matters: see
  [Configuration](./configuration.md#database).
- A database that already holds a Shofy Rust site is connected again and not filled: your data stays.
  This is not so for the tables of another application: use an empty database.
- From 1.0.1 on, an installation that stopped before your own account was saved can go on in the same browser.
  In another browser the wizard opens again after 30 minutes: enter the same database details.
- From 1.0.1 on, when the database is not empty and holds no finished site, the wizard says how many tables are in it
  and asks before it goes on. With your tick it **deletes all of them, also those of other applications**; without it
  nothing is changed.
- `CMS_ENABLE_INSTALLER=false` in `.env` switches the wizard off.

### Without the sample shop {#without-the-sample-shop}

An install without the sample shop starts with the Shofy theme and **Ecommerce as the only active
plugin**. Open **Plugins** in the admin and activate **Payment**, then the others you need. Or from
the console:

```bash
./shofy-rust plugin:activate payment
```

### From the console

```bash
cp .env.example .env
# edit .env: APP_URL, DATABASE_URL, APP_ENV=production, APP_DEBUG=false
./shofy-rust key:generate
./shofy-rust migrate --force
./shofy-rust user:create                         # the first super user
./shofy-rust plugin:activate payment
```

To fill the empty database with a sample shop, do this instead of the last two commands:

```bash
./shofy-rust cms:theme:preset-sample shofy electronics --force
./shofy-rust user:password admin                 # the sample's admin account: choose a new password
```

::: danger
`cms:theme:preset-sample` **replaces everything in the database**. Use it on a new shop only.
:::

`migrate --force` is needed when `APP_ENV=production`: without `--force` the command asks first.

## 4. Run it as a service

`./shofy-rust serve` in a terminal is fine for a first look. For a real shop, run it under
systemd behind nginx, with the scheduler and the queue worker:
[Running on a server](./deployment.md).

## 5. Activate your license

Sign in at `/admin` and activate the license in **Settings › General**: [License](./license.md).

## 6. Set up your shop

Store address, currencies, taxes, shipping and payments: [Set up your shop](./shop-setup.md).
