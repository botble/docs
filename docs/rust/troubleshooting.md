---
title: Troubleshooting
description: Common problems when installing and running Botble Rust CMS.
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
  by the program at `/storage/...`: every such block needs `try_files $uri @botble_rust;`
  ([Running on a server](./deployment.md#nginx)).
- **After a migration from PHP**: the PHP site's `public/storage` was not copied
  ([Migration guide](./migrating-from-php.md)).
- **After restoring a backup, on 0.1.0**: restart the service, then update to 0.1.1.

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
`migrate --force`, `db:seed sample_content --force`, `system:update --force`,
`botble:import-legacy --force`, `plugin:remove <id> --force`.

## `migrate` or `db:seed` says "cancelled" in production

Same cause: with `APP_ENV=production` they ask first. Add `--force`.

## A plugin cannot be activated: "Run the database migrations first"

Its tables are missing (after an update, or after its data was removed):

```bash
./botble-rust migrate --force
./botble-rust plugin:activate <id>
```

## System Updater is missing or answers 404

The updater is switched off in `.env`: see [Updating](./updating.md#when-the-updater-is-not-there).

## The update downloads but is not installed

The service user must be able to replace the program and write `public/` and `resources/`:

```bash
chown -R www-data:www-data /var/www/example.com
```

## `/api/v1/...` answers 503

The REST API is off by default, as in Botble PHP. Switch it on in **Settings › API**.

## "Permission denied" or "cannot execute binary file" when starting

- `chmod +x botble-rust`
- The program is for another platform: use the folder that matches `uname -sm`
  ([Requirements](./requirements.md)).
- "version `GLIBC_2.28' not found": the operating system is older than the release supports.

## The installer answers 403

The wizard belongs to the browser that started it. Continue in that browser, wait 30 minutes,
or delete `storage/installing` on the server.

## I forgot the admin password

```bash
./botble-rust user:password admin      # the username or email
```

## Still stuck?

Email [contact@botble.com](mailto:contact@botble.com) with the version (bottom of any admin
page), the operating system, the database version and the relevant lines of the log.
