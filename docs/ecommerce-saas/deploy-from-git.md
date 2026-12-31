---
title: Deploy from Git
description: Keep your own changes to Ecommerce SaaS in a Git repository and deploy them to staging and production without touching store data, uploads or .env.
---

# Deploy from Git

Use this page if you change the code (your own plugin, theme edits, new columns) and want a
repeatable way to bring those changes to your server. If you run the platform unmodified, you do
not need Git: follow the [Upgrade Guide](./upgrade.md).

The workflow is **local → Git → staging → production**. A release is a Git tag, and one script on
the server deploys it.

::: warning Keep the repository private
The [license](./license.md) does not allow publishing the source code.
:::

## Prepare the repository

### 1. Commit the untouched release first

Start from the `main.zip` of the version your server runs, before any change of yours:

```bash
git init -b main
git add -A
git commit -m "Ecommerce SaaS 1.0.x"
git tag v0-baseline
git branch botble-base
git ls-files .env        # must print nothing
```

The `botble-base` branch only ever holds our releases. It is what makes
[new versions](#install-a-new-botble-version) easy to merge.

If files were changed directly on the server, copy those changes into the repository before your
first deployment. The deployment replaces them.

### 2. Check what .gitignore leaves out

`vendor/`, `public/vendor/core` and `public/themes` are not in Git. The deploy script rebuilds them.

`lang/` is ignored too, with exceptions listed in `.gitignore`. If you added a language, add an
exception for it, or it will be missing from the repository:

```text
!/lang/vi
!/lang/vi.json
```

### 3. Rebuild vendor on your computer

```bash
rm -rf vendor
composer install
git checkout composer.lock
```

In the release zip, `vendor/botble/` holds **copies** of `platform/core` and `platform/packages`, and
PHP runs those copies, so edits in `platform/core` and `platform/packages` appear to do nothing.
After `composer install` they are links and your edits take effect. If you edited files in
`vendor/botble/`, move those edits to `platform/` before deleting `vendor/`.

Composer rewrites a few labels in `composer.lock` on every install. The last command undoes that.

## Prepare the server

These steps assume Ubuntu, root access and PHP running as `www-data`. Repeat step 3 for every
install folder.

1. Install [Composer](https://getcomposer.org/download/) as `/usr/local/bin/composer`, and create
   the folders the script needs:

   ```bash
   install -d -m 755 -o www-data -g www-data /var/cache/composer-web
   install -d -m 700 -o www-data -g www-data /var/www/.ssh
   install -d -m 700 /var/backups/ecommerce-saas
   ```

2. Create a key and add the public part to your Git host as a **read-only deploy key**:

   ```bash
   sudo -u www-data -H ssh-keygen -t ed25519 -N "" -f /var/www/.ssh/id_ed25519
   cat /var/www/.ssh/id_ed25519.pub
   sudo -u www-data -H ssh -o StrictHostKeyChecking=accept-new -T git@gitlab.com
   ```

3. Connect the install folder to the repository. This changes no files yet:

   ```bash
   cd /var/www/production
   sudo -u www-data -H git init -q -b server
   sudo -u www-data -H git remote add origin git@gitlab.com:your-group/your-project.git
   ```

## The deploy script

Save it as `/usr/local/bin/deploy.sh`, set the values at the top and run
`chmod 755 /usr/local/bin/deploy.sh`. For staging, save a second copy, for example
`deploy-staging.sh`, with its own `APP`, `CENTRAL_DB`, `STORE_PREFIX`, `WORKER` and `BACKUPS`, and
an empty `STAGING`.

It runs `mysql` and `mysqldump` as root. If root needs a password, put it in `/root/.my.cnf`.

```bash
#!/bin/bash
# Usage: deploy.sh v1.0.0
set -Eeuo pipefail

APP=/var/www/production            # the install folder
STAGING=/var/www/staging           # leave empty if you have no staging on this server
CENTRAL_DB=saas_central            # DB_DATABASE in .env
STORE_PREFIX=tenant_               # TENANCY_DB_PREFIX in .env
WORKER=queue-worker                # your queue worker service
PHP_FPM=php8.3-fpm
WEB_USER=www-data
BACKUPS=/var/backups/ecommerce-saas

TAG="${1:?Usage: deploy.sh <tag>}"
BACKUP="$BACKUPS/$(date +%Y%m%d-%H%M%S)"
WEB="sudo -u $WEB_USER -H"
export COMPOSER_HOME=/var/cache/composer-web
cd "$APP"

# Checks: nothing has changed yet if one of these stops the script
$WEB git fetch --quiet --tags origin
COMMIT=$($WEB git rev-parse --verify --quiet "refs/tags/$TAG^{commit}") || { echo "Tag $TAG does not exist"; exit 1; }
if [ -n "$STAGING" ] && [ "$APP" != "$STAGING" ] && [ "$COMMIT" != "$($WEB git -C "$STAGING" rev-parse HEAD)" ]; then
  echo "Staging is not running $TAG. Deploy and test it there first."; exit 1
fi
if $WEB git rev-parse --verify --quiet HEAD >/dev/null; then
  CHANGED=$($WEB git status --porcelain --untracked-files=no -- . ':!composer.lock')
  [ -z "$CHANGED" ] || { echo "Files were edited on the server:"; echo "$CHANGED"; exit 1; }
fi

trap 'echo "FAILED. Still in maintenance mode. Backup: $BACKUP"' ERR

# Maintenance mode and backup
$WEB php artisan down
systemctl stop "$WORKER"
install -d -m 700 "$BACKUP"
cp .env "$BACKUP/env"
$WEB git rev-parse --verify --quiet HEAD > "$BACKUP/commit" || true
STORES=$(mysql -N -e "SHOW DATABASES LIKE '${STORE_PREFIX//_/\\_}%'")
for DB in "$CENTRAL_DB" $STORES; do
  mysqldump --single-transaction --routines --triggers --add-drop-database --databases "$DB" | gzip > "$BACKUP/$DB.sql.gz"
done

# Code. .env, storage/ and uploads are not in Git, so they stay as they are
$WEB git checkout --quiet --force "$TAG"
# First deployment only: replace the vendor/ of the release zip
[ -L vendor/botble/tenancy ] || mv vendor "$BACKUP/vendor"
$WEB --preserve-env=COMPOSER_HOME composer install --no-dev --no-interaction --no-progress

# Databases: the platform first, then every store
$WEB php artisan migrate --force
$WEB php artisan tenancy:activate-plugins
$WEB php artisan tenancy:migrate-tenants

# Assets and caches
$WEB php artisan cms:publish:assets
$WEB php artisan tenancy:publish-theme-assets
$WEB php artisan optimize:clear

systemctl reload "$PHP_FPM"
systemctl start "$WORKER"
$WEB php artisan up
trap - ERR
$WEB php artisan tenancy:preflight
echo "Now running $TAG"
```

`.env`, `storage/` and uploaded files are not in Git, so a deployment does not touch them.

::: danger Do not cache the config
Do not add `php artisan config:cache` or `php artisan optimize` to the script. Cached config pins
the central database credentials. See [Architecture](./architecture.md#what-is-not-supported).
:::

### First run

Push the baseline and deploy it before any change of yours:

```bash
git push origin main botble-base v0-baseline     # on your computer
deploy-staging.sh v0-baseline                    # on the server
deploy.sh v0-baseline
```

This is the code the server already runs, so nothing should look different afterwards.

## Deploy a release

```bash
git tag v1.0.0                       # on your computer
git push origin main v1.0.0

deploy-staging.sh v1.0.0             # on the server, then test staging
deploy.sh v1.0.0                     # in a quiet hour
```

On staging, sign up a new store, place an order, and open a store that existed before the update.
Visitors see a 503 page while the script runs.

A CI/CD pipeline can call the same script later. Get a few manual deployments right first, because
a pipeline also needs a key to your server.

## Database changes

Write a migration for every change. **Never import your local database** into staging or
production: it replaces the stores, plans, orders and settings that are there.

A migration in `database/migrations`, or in the `database/migrations` folder of your plugin, runs on
the central database **and** on every store database, and on each new store. Check before you
change something, so it is safe to run again:

```php
public function up(): void
{
    if (Schema::hasTable('ec_products') && ! Schema::hasColumn('ec_products', 'my_code')) {
        Schema::table('ec_products', function (Blueprint $table): void {
            $table->string('my_code', 60)->nullable();
        });
    }
}
```

| What you changed locally | How to move it |
|---|---|
| Tables and columns | Migration, as above |
| Data every store needs | Migration that starts with `if (! tenancy()->initialized) { return; }` |
| Data for the platform only | Migration that starts with `if (tenancy()->initialized) { return; }` |
| Plans, prices, website text, settings | Enter them in each operator console |
| Test stores, products and orders | Do not move them |

Do not edit a migration that has already run on a server: write a new one. To see what each store
would get, run `php artisan tenancy:migrate-tenants --pretend`.

The script activates only the plugins a new store can be seeded with. Activate your own plugin once
on each server with `php artisan cms:plugin:activate your-plugin`, then run
`php artisan tenancy:migrate-tenants` and restart the queue worker.

## Undo a failed deployment

If a step fails, the site stays in maintenance mode and the script prints its backup folder. Put the
code and the databases back:

```bash
cd /var/www/production
B=/var/backups/ecommerce-saas/20270105-220000

sudo -u www-data -H git checkout --force "$(cat $B/commit)"
sudo -u www-data -H env COMPOSER_HOME=/var/cache/composer-web composer install --no-dev
for F in $B/*.sql.gz; do gunzip -c "$F" | mysql; done
sudo -u www-data php artisan optimize:clear
systemctl reload php8.3-fpm
systemctl start queue-worker
sudo -u www-data php artisan up
```

If the very first deployment failed, `commit` is empty: use `v0-baseline` instead.

::: warning Only right after a failed deployment
This restores the databases, so orders and signups made after the backup are lost. If you find a
bug later, use `git revert` and deploy the result as a new tag.
:::

The script does not delete old backups, and they do not include uploads. Keep your
[daily backup](./backup-restore.md) running and stored on another server.

## Install a new Botble version

Once you deploy from Git, do not use **Console → System update**. It changes files on the server,
and the next deployment stops because of them. Merge the new release on your computer instead:

```bash
git checkout botble-base
unzip -o ~/Downloads/main.zip -x .env 'vendor/*'
git add -A
git commit -m "Ecommerce SaaS 1.0.y"
git checkout main
git merge botble-base
composer install
git checkout composer.lock
```

Keep `main.zip` outside the project folder, or `git add -A` commits it too.

If you replaced files we ship, such as the default logo, check that the merge kept yours. Then test
and deploy it like any other release.

Merges stay small when your work is in [your own plugin](./addons-developer-contract.md) or
[theme](./adding-a-theme.md) rather than in `platform/core`, `platform/packages` or our plugins.

## Learn more

- [Upgrade Guide](./upgrade.md)
- [Backup and restore](./backup-restore.md)
- [Artisan commands](./commands.md)
