---
title: Installation
description: Install Botble Rust CMS from a release, in the browser or from the console.
---

# Installation

Your download, `botble-rust-x.y.z-full.zip`, holds the ready-built program in `release/`, the
source code in `source/` and this guide in `docs/`. This page installs the release; to build your
own, see [Building from source](./building-from-source.md).

The `release/` folder holds:

```
bin/linux-x86_64/botble-rust     the program, one folder per platform
bin/linux-aarch64/botble-rust
bin/macos-aarch64/botble-rust
public/                          CSS, JavaScript, images and theme assets
resources/                       views and translations
database/seeders/files/          images of the sample site
database/seeders/translations/   its texts in five more languages
.env.example                     settings template
```

## 1. Put the files in place

Create a folder for the site and copy into it the program for your platform, `public/`,
`resources/` and `database/`:

```bash
mkdir -p /var/www/example.com && cd /var/www/example.com
unzip /path/to/botble-rust-x.y.z-full.zip -d /tmp/botble-rust
release=$(echo /tmp/botble-rust/*/release)
cp "$release/bin/linux-x86_64/botble-rust" .      # linux-aarch64 on an ARM server
cp -r "$release/public" "$release/resources" "$release/database" "$release/.env.example" .
chmod +x botble-rust
mkdir -p storage
```

The folder then looks like this:

```
botble-rust   public/   resources/   database/   storage/   .env.example
```

The user that runs the program must own the folder: it writes `.env`, `storage/` and, when it
updates itself, the program.

## 2. Create a database

```sql
CREATE DATABASE botble CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'botble'@'localhost' IDENTIFIED BY 'a-strong-password';
GRANT ALL PRIVILEGES ON botble.* TO 'botble'@'localhost';
```

## 3. Install

Choose one of the two ways.

### In the browser

Start the program:

```bash
./botble-rust serve --host 0.0.0.0 --port 8000
```

Open `http://your-server:8000`. With no `.env` every page leads to `/install`:

| Step | What happens |
|---|---|
| Welcome | Pick the wizard's language. |
| Server Requirements | Checks that the program can write `.env` and `storage/`. |
| Environment Settings | Site title, URL and database. The connection is tried first; on failure nothing is written. Then `.env` is created with a new `APP_KEY` and **the program restarts itself**. The page reloads on its own. |
| Create account | The tables are created, the sample site is added unless you untick "Install the sample site", and your account becomes the first super user. |
| Done | `/install` now redirects to the home page. |

::: warning
Until the install is finished, the wizard is open to whoever reaches the address first. Finish
it right after starting the program, or install from the console instead.
:::

Good to know:

- Type the URL you will really use (`https://example.com`). After the install the program
  answers only at that host.
- On MariaDB the wizard writes a `mariadb://` database address. This matters: see
  [Configuration](./configuration.md#database).
- `CMS_ENABLE_INSTALLER=false` in `.env` switches the wizard off.

### From the console

```bash
cp .env.example .env
# edit .env: APP_URL, DATABASE_URL, APP_ENV=production, APP_DEBUG=false
./botble-rust key:generate
./botble-rust migrate --force
./botble-rust user:create                         # the first super user
./botble-rust db:seed sample_content --force      # optional: the sample site
```

`--force` is needed when `APP_ENV=production`.

## 4. Run it as a service

`./botble-rust serve` in a terminal is fine for a first look. For a real site, run it under
systemd behind nginx: [Running on a server](./deployment.md).

## 5. Activate your license

Sign in at `/admin` and activate the license in **Settings › General**: [License](./license.md).
