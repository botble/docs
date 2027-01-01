---
title: Command reference
description: The console commands of Shofy Rust.
---

# Command reference

Commands run from the site folder, as the user that owns it:

```bash
cd /var/www/example.com
sudo -u www-data ./shofy-rust <command>
./shofy-rust list                 # every command
./shofy-rust <command> --help
```

Commands that ask before they act cannot ask from cron or a script. Add `--force` there.

## The shop

| Command | What it does |
|---|---|
| `cms:theme:preset-sample shofy <preset>` | **Replaces everything** with a sample shop ([Sample shops](./demo-mode.md)) |
| `cms:ecommerce:seed-eu-vat` | Add the VAT rates of the EU member states |
| `cms:ecommerce:cancel-pending-orders` | Cancel unpaid orders older than the limit in the settings, also ones whose bank debit was refused. An order with a payment that is still pending stays, also when that payment is less than the order's total |
| `cms:ecommerce:private-digital-files` | Make the digital product files on Amazon S3, DigitalOcean Spaces or Wasabi private, and name those that are still open to everybody; `--dry-run` only lists them ([Media](./configuration.md#media)) |
| `cms:ecommerce:release-expired-reservations` | Give held stock and coupons free |
| `cms:check-abandoned-carts` | Mark abandoned carts. `--cleanup` deletes old ones |
| `cms:abandoned-carts:email` | Send the reminders |
| `cms:cleanup-expired-carts` | Delete old saved carts. `--stats` only shows the numbers |
| `cms:prune-shared-wishlists` | Delete old shared wishlists |
| `cms:shippo:init` | Test data for Shippo. **Changes your store's address**: test shops only |
| `cms:push-notification:send` | Send a push notification to your app |

The scheduler runs most of them for you ([Scheduled tasks](./cronjob.md)).

## Running the program

| Command | What it does |
|---|---|
| `serve --host 127.0.0.1 --port 8000` | Start the web program |
| `schedule:work` | Run the scheduled tasks, every minute |
| `schedule:list` | Show the scheduled tasks |
| `queue:work` | Run the queued jobs |
| `queue:failed`, `queue:retry`, `queue:flush` | Show, repeat or delete failed jobs |
| `queue:restart` | Restart the workers |
| `migrate --force` | Create or update the tables |
| `migrate:status` | List the migrations |
| `key:generate` | Write a new `APP_KEY`. **Not on a running shop**: what was encrypted with the old one is lost |
| `cache:clear` | Clear the cache |
| `system:update --force` | Install the latest release ([Updating](./updating.md)) |
| `license:activate` | Activate the license ([License](./license.md)) |

## Users, plugins and theme

| Command | What it does |
|---|---|
| `user:create` | Create a super user |
| `user:password <username-or-email>` | Set a new password |
| `plugin:list`, `plugin:activate <id>`, `plugin:deactivate <id>` | Manage [plugins](./plugins.md) |
| `plugin:remove <id>` | List what a removal deletes. With `--force` it deletes the plugin's data |
| `theme:list`, `theme:activate shofy` | The theme |
| `theme:options:check` | Compare the saved theme options with the theme's |

## Data and files

| Command | What it does |
|---|---|
| `cms:backup:create <name>` | Back up the database and uploads |
| `cms:backup:list`, `cms:backup:restore`, `cms:backup:remove` | Manage [backups](./backup.md) |
| `cms:backup:clean` | Delete **all** backups |
| `cms:db:export` | Export the database as an SQL file |
| `cms:db:import <file>` | [Import an SQL file](./backup.md#importing-an-sql-file). **Replaces the tables** |
| `cms:data-synchronize:clear-chunks` | Delete files of abandoned imports |
| `media:thumbnail:generate` | Make the thumbnails again |
| `cms:media:copy-to-connection <to>` | Copy the media to another storage |
| `botble:import-legacy` | Convert the database of a PHP shop ([Migration guide](./migrating-from-php.md)) |
| `botble:db-name` | Show the database in use |

## Checks and cleaning

| Command | What it does |
|---|---|
| `cms:mail:test` | Send the test email |
| `cms:cronjob:test` | Record that the scheduler ran |
| `cms:log:clear` | Clear the log files |
| `cms:activity-logs:clear`, `cms:request-logs:clear` | Empty the audit log and the request log |
| `cms:page-cache:clear` | Clear the stored pages |
| `sitemap:indexnow` | Send the sitemap to IndexNow |

## Coming from the PHP edition

Commands that start with `php artisan` do not work. Some have another name:

| PHP edition | Shofy Rust |
|---|---|
| `php artisan cms:user:create` | `./shofy-rust user:create` |
| `php artisan cms:user:password:change` | `./shofy-rust user:password <username-or-email>` |
| `php artisan cms:plugin:activate <name>` | `./shofy-rust plugin:activate <id>` |
| `php artisan cms:license:activate` | `./shofy-rust license:activate` |
| `php artisan cms:update` | `./shofy-rust system:update --force` |

Commands that create or publish code and assets (`cms:make:*`, `cms:publish:assets`) do not exist:
there is nothing to publish in a compiled program.
