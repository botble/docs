---
title: Troubleshooting
description: Common problems when installing and running Martfury Rust.
---

# Troubleshooting

Start with the program's log. It is written to the service's output
(`LOG_CHANNEL=stderr`): `journalctl -u example.com -n 100`.

## Every page answers 500 on MariaDB

The log shows "You have an error in your SQL syntax ... near 'as \`excluded\` on duplicate key
update'". `DATABASE_URL` starts with `mysql://` on a MariaDB server. Change it to `mariadb://`
and restart. See [Configuration](./configuration.md#database).

## Uploaded images answer 404

- **nginx**: a static-file `location` that does not fall back to the program. Uploads are served
  by the program at `/storage/...`: every such block needs `try_files $uri @martfury_rust;`
  ([Running on a server](./deployment.md#nginx)).
- **After a migration from PHP**: the PHP site's `public/storage` was not copied
  ([Migration guide](./migrating-from-php.md)).

## The site answers at the IP address but not the domain, or the other way round

After the install the program answers only at the host in `APP_URL`. Set `APP_URL` to the public
address and restart. nginx must pass the `Host` header (`proxy_set_header Host $host;`).

## "Session expired" on every form, or signing in loops back to the form

- `APP_URL` says `https://` but the program sees plain HTTP: set `TRUSTED_PROXIES` to your
  proxy's address and pass `X-Forwarded-Proto` from nginx.
- The browser reaches the site at another host than `APP_URL`.

## Everyone is rate-limited at once ("Too many attempts")

The program sees every visitor at nginx's address. Set `TRUSTED_PROXIES` and pass
`X-Forwarded-For`.

## A command says it "can't ask ... without an interactive terminal"

Commands that confirm before acting cannot ask from cron or a script. Add `--force`:
`migrate --force`, `cms:theme:preset-sample ... --force`, `system:update --force`,
`botble:import-legacy --force`, `plugin:remove <id> --force`.

## `migrate` says "cancelled" in production

Same cause: with `APP_ENV=production` it asks first. Add `--force`.

## Payments or the marketplace are missing after the install

You installed without the sample shop, so only Ecommerce and Blog are active. Switch the other plugins on
([Installation](./installation.md#without-the-sample-shop)).

## Live payment keys are refused

`APP_ENV` in `.env` is not `production`, or `PAYMENT_SANDBOX_ONLY=true` is set. Correct it and
restart ([Payments](./payments.md)).

## A customer paid but the order is not there

Look in **Ecommerce › Incomplete orders** and in **Payments › Payment Logs**. The gateway's webhook is
probably missing or its secret is wrong ([Payments](./payments.md#a-payment-does-not-arrive)).

## Webhooks to my other system are not sent

The queue worker does not run ([Running on a server](./deployment.md#the-queue)), or the address
is inside a private network. `./martfury-rust queue:failed` lists the failed ones.

## Reminders are not sent, or stock stays on hold

The scheduler does not run ([Scheduled tasks](./cronjob.md)).

## Shippo shows no rates

- The method is not offered with cash on delivery.
- The store's address and the customer's need a country, state, city and zip code from the
  Location plugin's lists ([Shipping](./shipping.md#shippo)).
- A live token is refused while `APP_ENV` is not `production`.

## A digital file or a tax ID cannot be read after the migration

The `APP_KEY` is not the one of the PHP shop
([Migration guide](./migrating-from-php.md#_3-write-env)).

## An import refuses my Excel file

Save it as `.xlsx` or `.csv`. Older `.xls` files cannot be read.

## A plugin cannot be activated: "Run the database migrations first"

Its tables are missing (after an update, or after its data was removed):

```bash
./martfury-rust migrate --force
./martfury-rust plugin:activate <id>
```

## System Updater is missing or answers 404

The updater is switched off in `.env`: see [Updating](./updating.md#when-the-updater-is-not-there).

## The update downloads but is not installed

The service user must be able to replace the program and write `public/` and `resources/`:

```bash
chown -R www-data:www-data /var/www/example.com
```

## `/api/v1/...` answers 503

The REST API is off by default, as in the PHP edition. Switch it on in **Settings › API**.

## "Permission denied" or "cannot execute binary file" when starting

- `chmod +x martfury-rust`
- The program is for another platform: use the folder that matches `uname -sm`
  ([Requirements](./requirements.md)).
- "version `GLIBC_2.28' not found": the operating system is older than the release supports.

## The installer answers 403

The wizard belongs to the browser that started it. Continue in that browser, wait 30 minutes,
or delete `storage/installing` on the server.

## I forgot the admin password

```bash
./martfury-rust user:password admin      # the username or email
```

## Still stuck?

Email [contact@botble.com](mailto:contact@botble.com) with the version (bottom of any admin
page), the operating system, the database version and the relevant lines of the log.
