---
title: Command reference
description: Console commands of Botble Rust CMS and their Botble PHP names.
---

# Command reference

Commands run from the site folder, as the user that owns it:

```bash
cd /var/www/example.com
sudo -u www-data ./botble-rust <command>
./botble-rust list                 # every command
./botble-rust <command> --help
```

## Botble PHP commands and their Rust names

| Botble PHP | Botble Rust |
|---|---|
| `php artisan serve` | `./botble-rust serve --host 127.0.0.1 --port 8000` |
| `php artisan key:generate` | `./botble-rust key:generate` |
| `php artisan migrate --force` | `./botble-rust migrate --force` |
| `php artisan schedule:run` | `./botble-rust schedule:run` (or `schedule:work`) |
| `php artisan queue:work` | `./botble-rust queue:work` |
| `php artisan cache:clear` | `./botble-rust cache:clear` |
| `php artisan cms:user:create` | `./botble-rust user:create` |
| `php artisan cms:user:password:change` | `./botble-rust user:password <username-or-email>` |
| `php artisan cms:plugin:list` | `./botble-rust plugin:list` |
| `php artisan cms:plugin:activate <name>` | `./botble-rust plugin:activate <name>` |
| `php artisan cms:plugin:activate:all` | `./botble-rust plugin:activate:all` |
| `php artisan cms:plugin:deactivate <name>` | `./botble-rust plugin:deactivate <name>` |
| `php artisan cms:plugin:remove <name>` | `./botble-rust plugin:remove <name> [--force]` |
| `php artisan cms:theme:activate <name>` | `./botble-rust theme:activate <name>` |
| `php artisan cms:theme:options:check` | `./botble-rust theme:options:check` |
| (none) | `./botble-rust theme:list` |
| `php artisan cms:license:activate` | `./botble-rust license:activate` |
| `php artisan cms:update` | `./botble-rust system:update [--force]` |
| `php artisan db:seed` | `./botble-rust db:seed sample_content [--force]` |

## Same name as in Botble PHP

| Command | What it does |
|---|---|
| `cms:backup:create <name>` | Back up the database and uploads |
| `cms:backup:list`, `cms:backup:restore`, `cms:backup:remove`, `cms:backup:clean` | Manage backups; `clean` deletes **all** of them ([Backup and restore](./backup.md)) |
| `cms:db:export`, `cms:db:import` | Export and import the database as SQL |
| `cms:mail:test` | Send the test email to the site's admins |
| `cms:cronjob:test` | Record that the scheduler ran |
| `cms:log:clear` | Clear log files |
| `cms:activity-logs:clear`, `cms:activity-logs:clean-old-logs` | Audit logs |
| `cms:request-logs:clear`, `cms:request-logs:prune` | Request logs |
| `cms:system:cleanup` | Delete the preloaded data (needs `CMS_ENABLED_CLEANUP_DATABASE=true`) |
| `cms:media:copy-to-connection <to> [--from] [--only-missing]` | Copy media to another storage connection |
| `cms:translations:remove-unused-translations` | Remove unused translation lines |
| `cms:data-synchronize:clear-chunks` | Remove abandoned import files |
| `cms:page-cache:clear`, `cms:page-cache:prune`, `cms:page-cache:report` | Server-side page cache |

## Only in Botble Rust

| Command | What it does |
|---|---|
| `botble:import-legacy` | Convert an imported Botble PHP database's times to UTC ([Migration guide](./migrating-from-php.md)) |
| `botble:db-name` | Print the database in use |

## Not in Botble Rust

`cms:install`, `cms:make:*`, `cms:plugin:install-from-marketplace`, `cms:plugin:assets:publish`,
`cms:theme:assets:publish`, `cms:theme:remove`, `cms:icons:update`, `cms:google-fonts:update`
and `cms:api:generate-docs` have nothing to do in a compiled program: plugins, themes and their
assets ship inside the release.
