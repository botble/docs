---
title: Migrating from PHP Shofy
description: Move a PHP Shofy shop (1.4.14 to 1.4.17) to Shofy Rust with its products, orders, customers, media and addresses.
---

# Migrating from PHP Shofy

Shofy Rust reads the database of PHP Shofy as it is: the same tables and the same addresses. You
copy the database and the files, run two commands and start the program.

::: danger The move is one way
After the import the database belongs to Shofy Rust. The PHP shop and the Rust shop **cannot
share one database**. Work on a **copy**. Keep the PHP shop and its backup until you are happy with
the result.
:::

## Check first

| Question | If not |
|---|---|
| Is the shop on **Shofy 1.4.14 to 1.4.17**? | Update the PHP shop first. The import refuses an older database and names what is missing. If that belongs to a plugin you have switched off, switch it on once in the PHP admin. |
| Does it use only [included plugins](./plugins.md#included-plugins)? | The features of every other plugin are missing after the move. |
| Is the code of the theme and plugins unchanged? | Your changes do not come over. |
| If it is a marketplace: do vendors pay their plans with something other than Mollie or SSLCommerz? | A plan cannot be paid with these two: [Marketplace](./marketplace.md#subscription-plans). |
| Are the ids in the database numbers? They are, unless the PHP shop's `.env` has `CMS_USING_UUIDS_FOR_ID=true` or `CMS_USING_ULIDS_FOR_ID=true`. | The shop cannot be moved: the import refuses UUID and ULID ids. |
| Does the new server have **MySQL 8.0.19 or newer**, or **MariaDB 10.6 or newer**? `SELECT VERSION();` shows it. | Update the database server first. The PHP edition also runs on older ones, the Rust edition does not. |
| Does the PHP shop hash passwords with **bcrypt**, the default? It does, unless its `.env` has `HASH_DRIVER=argon` or `HASH_DRIVER=argon2id`. | Nobody can sign in with their old password. Set a new one for an admin with `./shofy-rust user:password <username-or-email>`; customers and vendors use the link for a forgotten password on the sign-in page. |
| Do you have a VPS? | Shared hosting cannot run the Rust edition. |

Compare the list in **Plugins › Installed Plugins** of the PHP shop with the included plugins.
Decide for each other plugin whether you can do without it. Then read
[Differences from PHP Shofy](./differences-from-php.md).

## What comes over

| Comes over | Does not come over |
|---|---|
| Products, categories, brands, stock, prices, digital products | **Open carts**: they are emptied |
| Customers, their addresses and their passwords | Links to reset a password that were not used yet |
| Orders, payments, invoices, shipments, returns, refunds | The license: activate it again |
| Discounts, flash sales, taxes, shipping rules, currencies | `.env` settings: enter them again |
| Pages, blog, menus, widgets, theme options, sliders, ads | Translations you edited in the admin: PHP keeps them in files |
| Settings, gateway keys, admin users and roles | Plugins that are not included, and changes to the code |

A shop on a **child theme** (Shofy Beauty, Fashion, Grocery or Jewelry) becomes Shofy with the preset
of the same name. Its theme options and widgets come along ([Presets](./presets.md)).

::: tip Tell your customers
Carts are emptied. Choose a quiet hour, and finish or note the open checkouts first.
:::

## Before you start

1. **Update the PHP shop** to 1.4.14 to 1.4.17 and open it once to see that it works.
2. Find the **time zone of the old MySQL server**. Run this on it:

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
3. Put the PHP shop in **maintenance mode** (`php artisan down` on the PHP server), so that no order arrives
   while you copy.
4. **Back up** the database, the `public/storage` folder, the `storage/app` folder and the
   `.env` file of the PHP shop.

## Steps

### 1. Put the Rust program in place

Follow [Installation](./installation.md), **step 1 only**. Do not start the installer and do not load
a sample shop.

### 2. Copy the database

Create a new database (MySQL 8.0.19 or newer, or MariaDB 10.6 or newer) and load the dump of the PHP shop into it:

```bash
mysqldump -u root -p php_database > shofy-php.sql
mysql -u root -p -e "CREATE DATABASE shofy_rust CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
mysql -u root -p shofy_rust < shofy-php.sql
```

::: warning
The name of the new database must start with `shofy_rust`, for example `shofy_rust_example`. The
import refuses any other name, so that it can never convert the PHP shop's own database.
:::

### 3. Write `.env`

```bash
cp .env.example .env
```

Set in it:

```ini
APP_ENV=production
APP_DEBUG=false
APP_URL=https://example.com
APP_KEY=                       # copy the whole line from the PHP shop's .env
DATABASE_URL=mysql://user:password@127.0.0.1:3306/shofy_rust   # mariadb:// on MariaDB
TRUSTED_PROXIES=127.0.0.1
CMS_ENABLE_INSTALLER=false
# ADMIN_DIR=...                only if the PHP shop's admin address was not "admin"
```

::: danger Keep the same `APP_KEY`
Copy the `APP_KEY` line of the PHP shop. Do **not** run `key:generate`. Customers' tax IDs, some saved
secrets and the links to digital files were made with this key. With another key they cannot
be read.
:::

### 4. Copy the files

The uploads go from `public/storage` to `storage/app/public`. Keep the slash at the end of each path:

```bash
rsync -a /path/to/php-shop/public/storage/ /var/www/example.com/storage/app/public/
```

The private files are in `storage/app`: files of digital products, payment proofs, vendor
documents, and the invoice, label and email templates you changed:

```bash
rsync -a --exclude public /path/to/php-shop/storage/app/ /var/www/example.com/storage/app/
```

Then make the service's user the owner:

```bash
chown -R www-data:www-data /var/www/example.com
```

### 5. Add the program's own tables

```bash
./shofy-rust migrate --force
```

The shop's tables are there already and are kept. A few tables the program needs are added.

### 6. Convert the data

```bash
./shofy-rust botble:import-legacy --source-server-zone +00:00
```

Enter the zone you found instead of `+00:00`, for example `+07:00` or `Europe/Berlin`. The command asks once before
it starts. It:

- converts the stored times to UTC. It uses the zone you enter only for the columns that the old server had moved to
  UTC (type `TIMESTAMP`). Columns of the type `DATETIME` hold the time as the PHP shop wrote it, and are read that way,
- empties the saved carts and the unused password links,
- moves a child theme to Shofy with its preset.

The start and end times of discounts and flash sales stay as you typed them.

You can run it again: it then says that there is nothing to do. If it stops with a list of missing migrations, the PHP
shop is not up to date. Update it, copy the database again and start from step 2. The list can name
the migrations of a plugin that is switched off there: they run when you switch it on. Until the data is converted, the admin's dashboard shows a warning.

### 7. Start the shop

Set up the service, the scheduler, the queue worker and nginx
([Running on a server](./deployment.md)). Open `/admin` and sign in with your usual account.

## After the move

- [ ] Activate the [license](./license.md)
- [ ] Open some products, a category, the cart and the checkout
- [ ] Compare the number of products, customers and orders with the PHP shop
- [ ] Open an old order, its invoice and a digital download
- [ ] Sign in with a customer account
- [ ] Send the test email in **Settings › Email**
- [ ] Look at the taxes and shipping fees of a test order
- [ ] Place a test order with each payment method. The gateways' webhook addresses have not changed
- [ ] Look at the homepage and the footer, with the right [preset](./presets.md)
- [ ] Add the nightly [backup](./backup.md), and remove the PHP shop's cron line

### Marketplaces: check the cross-sales

In older PHP versions a vendor could add another store's product to the cross-sales and up-sales of their own, with a reduced
price for it. Shofy Rust no longer lets them, but keeps the rows that are there. This query lists them. Run it again with
`ec_product_up_sale_relations` for the up-sales, and take out what the other store did not agree to:

```sql
SELECT r.from_product_id, own.name AS vendor_product, r.to_product_id, other.name AS other_product, r.price, r.price_type
FROM ec_product_cross_sale_relations r
JOIN ec_products own ON own.id = r.from_product_id
JOIN ec_products other ON other.id = r.to_product_id
WHERE own.store_id > 0 AND NOT (other.store_id <=> own.store_id);
```

## Going back

The PHP shop still has its own database and files. Point the domain back to it and end its
maintenance mode. Orders placed in the Rust shop in the meantime are not in the PHP shop.

## How this was tested

The import was run with the database of a PHP Shofy 1.4.14 demo shop, on MySQL 8.4 and on
MariaDB 10.6. All rows and all sums of money were the same afterwards, except for the emptied carts, and the
sitemap listed the same addresses. The sample database of 1.4.15 and two
1.4.15 test shops with orders, one of them a marketplace, came over on both servers with the same rows
and sums. Two sample shops of 1.4.17 came over on MySQL 8.4 with the same rows.
Your shop is different: check it with the list above before you switch the domain.
