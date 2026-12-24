# Commands

Botble CMS provides a variety of Artisan commands to help you manage your application. This page lists all available commands and their usage.

Generator commands such as `cms:package:create`, `cms:plugin:create`, `cms:theme:create`, and `cms:widget:create` require the `botble/dev-tool` development dependency. They may be absent from production packages installed without development dependencies. Run `php artisan list` to see the commands available in your installation.

## Command Categories

- [Installation & Setup](#installation-setup)
- [Package Management](#package-management)
- [Plugin Management](#plugin-management)
- [Theme Management](#theme-management)
- [Widget Management](#widget-management)
- [Database Management](#database-management)
- [System Maintenance](#system-maintenance)
- [Backup & Restore](#backup-restore)
- [Logging & Monitoring](#logging-monitoring)
- [Miscellaneous](#miscellaneous)
- [Other Commands](#other-commands)

## Installation & Setup

### CMS Installation

Installs a fresh CMS database, with optional admin-user creation, plugin activation, and sample data, then publishes assets.

::: danger Fresh installations only
This command runs `migrate:fresh`, which drops all tables in the configured database before recreating them. Do not run it on an existing site or use it to upgrade. Follow the [Upgrade Guide](/cms/upgrade) for updates.
:::

```bash
php artisan cms:install
```

![Install CMS](./images/install-command.png)

This interactive command will:
1. Drop existing tables and run database migrations (`migrate:fresh`)
2. Optionally create a super user
3. Optionally activate all plugins
4. Optionally seed the database with sample data
5. Publish assets

### Create Admin User

Creates a new administrator user account.

```bash
php artisan cms:user:create
```

![Create User](./images/create-user.png)

The command will prompt you for:
- First name
- Last name
- Username
- Email
- Password

After creating the user, you can log in at `/admin` with the credentials you provided.

### Publish Assets

Copies assets from the `/platform` directory to make them accessible in the public directory.

```bash
php artisan cms:publish:assets
```

![Publish assets](./images/publish-assets.png)

This command publishes:
- Core assets to `/public/vendor/core`
- Plugin assets to `/public/vendor/core/plugins/{plugin}`
- Theme assets to `/public/themes/{theme}`

## Package Management

### Create a Package

Creates a new package in the `/platform/packages` directory.

```bash
php artisan cms:package:create <package>
```

![Create package](./images/create-package.png)

**Note:** After creating a package, you need to add it to your `composer.json` file and run `composer update` to load it.

## Plugin Management

### Create a Plugin

Creates a new plugin in the `/platform/plugins` directory with the basic structure.

```bash
php artisan cms:plugin:create <plugin>
```

![Create plugin](./images/create-plugin.png)

This command generates a complete plugin structure including:
- Controllers
- Models
- Routes
- Views
- Migrations
- Language files
- Service provider

### Activate a Plugin

Activates an existing plugin.

```bash
php artisan cms:plugin:activate <plugin>
```

![Activate plugin](./images/activate-plugin.png)

This command:
1. Adds the plugin to the list of activated plugins in the `settings` table
2. Runs migrations to update the database
3. Clears the application cache

### Activate All Plugins

Activates all plugins in the `/platform/plugins` directory.

```bash
php artisan cms:plugin:activate:all
```

### Deactivate a Plugin

Deactivates an existing plugin.

```bash
php artisan cms:plugin:deactivate <plugin>
```

![Deactivate plugin](./images/deactivate-plugin.png)

This command:
1. Removes the plugin from the list of activated plugins in the `settings` table
2. Clears the application cache

### Deactivate All Plugins

Deactivates all plugins in the `/platform/plugins` directory.

```bash
php artisan cms:plugin:deactivate:all
```

### Remove a Plugin

Completely removes an existing plugin.

```bash
php artisan cms:plugin:remove <plugin>
```

![Remove plugin](./images/remove-plugin.png)

This command:
1. Deactivates the plugin
2. Removes the plugin's assets
3. Drops the plugin's database tables
4. Deletes the plugin directory

### Remove All Plugins

Removes all plugins from the `/platform/plugins` directory.

```bash
php artisan cms:plugin:remove:all
```

### List Plugins

Displays a list of all plugins and their activation status.

```bash
php artisan cms:plugin:list
```

### Publish Plugin Assets

Publishes assets for a plugin. The plugin name is required — to republish everything, use
`php artisan cms:publish:assets`.

```bash
php artisan cms:plugin:assets:publish <plugin>
```

### Discover Plugins

Rebuilds the plugin manifest cache.

```bash
php artisan cms:plugin:discover
```

## Theme Management

### Create a Theme

Creates a new theme in the `/platform/themes` directory.

```bash
php artisan cms:theme:create <theme>
```

This command generates a complete theme structure with all necessary files and directories.

### Activate a Theme

Sets a theme as the active theme for your site.

```bash
php artisan cms:theme:activate <theme>
```

This command updates the active theme in the settings and clears the cache.

### Remove a Theme

Completely removes a theme from the system.

```bash
php artisan cms:theme:remove <theme>
```

**Note:** You cannot remove the currently active theme. You must activate another theme first.

![Theme commands](./images/theme-commands.png)

### Publish Theme Assets

Copies theme assets to the public directory to make them accessible.

```bash
php artisan cms:theme:assets:publish [theme]
```

If no theme name is provided, it publishes assets for all themes.

### Remove Theme Assets

Deletes published theme assets from the public directory.

```bash
php artisan cms:theme:assets:remove <theme>
```

The theme name is required. In an interactive terminal, Laravel can prompt for the missing name; provide it explicitly in scripts.

### Clear Theme Cache

Clears the cached theme data (options, registered assets, compiled partial lookups).

```bash
php artisan cms:theme:clear-cache
```

### Clean Up Shared Theme Options

Finds currently registered shared theme-option fields and removes stale locale-specific copies of those fields. It does not generally discover deleted option definitions. Use `--dry-run` to preview the rows before deleting them.

```bash
php artisan cms:theme:options:cleanup-shared --dry-run
# Remove the previewed localized copies
php artisan cms:theme:options:cleanup-shared
```

### Check Theme Options

Checks for differences between theme options in the database and option definitions.

```bash
php artisan cms:theme:options:check
```

## Widget Management

Widgets are always associated with a theme and are located within the theme directory.

### Create a Widget

Creates a new widget in the current active theme.

```bash
php artisan cms:widget:create <widget>
```

This command creates a widget in `/platform/themes/your-theme/widgets` and automatically registers it in the `registration.php` file.

### Remove a Widget

Removes an existing widget from the current active theme.

```bash
php artisan cms:widget:remove <widget>
```

![Widget commands](./images/widget-commands.png)

## Database Management

### Export Database

Exports MySQL to SQL text or PostgreSQL to a custom-format dump.

```bash
php artisan cms:db:export [output]
```

**MySQL:** defaults to `database.sql`; the optional `output` argument selects another path.

**PostgreSQL:** always writes `database.pgsql.dump` in the project root and ignores `output`. It uses `pg_dump -Fc`, so this is a custom-format dump for `pg_restore`, not SQL text.

### Import Database

Imports a database from an SQL file.

```bash
php artisan cms:db:import [file]
```

By default, the command looks for `database.sql` in the root directory. You can specify a different file path as an argument.

### Change Slug Prefix

Changes or sets the prefix for slugs of a specific model.

```bash
php artisan cms:slug:prefix <class> --prefix=<prefix>
```

Example:
```bash
php artisan cms:slug:prefix "Botble\\Blog\\Models\\Post" --prefix="blog"
```

## System Maintenance

### Clean Up System

Cleans up the database by removing unnecessary data while preserving essential records.

```bash
php artisan cms:system:cleanup
```

**Warning:** This command will delete most data from the database. Use with caution and only when you want to reset your system.

### Clear Expired Cache

Removes expired cache items from the system.

```bash
php artisan cms:cache:clear-expired
```

### Compress Images

Compresses images in a media folder to reduce file size without significant quality loss. The folder argument is
required.

```bash
php artisan cms:images:compress <folder>
```

### Fetch Google Fonts

Downloads Google Fonts for local hosting.

```bash
php artisan cms:google-fonts:fetch
```

### Update Google Fonts

Updates the list of available Google Fonts.

```bash
php artisan cms:google-fonts:update
```

## Backup & Restore

### Create Backup

Creates a backup of the database and uploaded files. Supply a name, or the interactive command will prompt for one.

```bash
php artisan cms:backup:create "before-upgrade" --description="Before updating the CMS"
```

### Restore Backup

Restores a backup from a specific date or the latest backup. The date is passed as an option, not a positional
argument.

```bash
php artisan cms:backup:restore --backup=<backup-date>
```

If `--backup` is omitted, it restores the latest backup.

### List Backups

Displays a list of all available backups.

```bash
php artisan cms:backup:list
```

### Remove Backup

Deletes a specific backup. The backup date is required. Add `--force` to skip the confirmation prompt.

```bash
php artisan cms:backup:remove <backup-date> --force
```

### Clean Backups

Removes all backups from the system.

```bash
php artisan cms:backup:clean
```

## Logging & Monitoring

### Clear Log Files

Deletes all log files from the `storage/logs` directory.

```bash
php artisan cms:log:clear
```

### Clear Activity Logs

Deletes all activity logs from the database.

```bash
php artisan cms:activity-logs:clear
```

### Clean Old Activity Logs

Removes activity logs older than 30 days.

```bash
php artisan cms:activity-logs:clean-old-logs
```

### Clear Request Logs

Deletes all request error logs from the database.

```bash
php artisan cms:request-logs:clear
```

## Miscellaneous

### Activate License

Activates your Botble CMS license. Both values are passed as options — there is no positional argument.

```bash
php artisan cms:license:activate --buyer=<envato-username> --purchase_code=<purchase-code>
```

Run it without options to be prompted for each value interactively.

### Update CMS

Updates the CMS to the latest version.

```bash
php artisan cms:update
```

This command:
1. Downloads the latest version
2. Extracts the files
3. Updates the core and packages
4. Runs migrations
5. Publishes assets

## Other Commands

More commands shipped with the core, packages, and plugins. Commands from `botble/dev-tool` are marked with *(dev)*. Run `php artisan help <command>` to see all arguments and options.

| Command | Description |
|---------|-------------|
| `cms:user:password:change` | Change an admin user's password |
| `cms:user:rebuild-permissions` | Rebuild user permissions from their roles *(dev)* |
| `cms:cache:warm` | Warm up application caches for faster boot |
| `cms:cache:auto-clear` | Clear framework cache when its size exceeds the configured threshold |
| `cms:page-cache:clear` / `cms:page-cache:prune` | Invalidate all page-cache entries / delete expired ones |
| `cms:page-cache:report` | Summarise page cache shadow-mode results |
| `cms:menu:clear-cache` | Clear cached menu URLs |
| `cms:cronjob:test` | Run a test cronjob (used to verify the [cronjob](/cms/cronjob) setup) |
| `cms:mail:test` | Send a test email *(dev)* |
| `cms:media:thumbnail:generate` | Generate thumbnails for images (`--override`, `--batch-size`, `--start-offset`) |
| `cms:media:thumbnail:delete` | Delete thumbnails for all images |
| `cms:media:insert-watermark` | Insert watermark into existing images |
| `cms:media:image:crop` | Crop images |
| `cms:media:chunks:clear` | Clear the chunked-upload temp directory |
| `cms:theme:rename <name> <newName>` | Rename a theme |
| `cms:plugin:install-from-marketplace <name>` | Install a plugin from marketplace.botble.com |
| `cms:plugin:make:crud` | Create a CRUD module inside a plugin *(dev)* |
| `cms:package:remove <package>` | Remove a package from `/platform/packages` *(dev)* |
| `cms:plugin:clear-compiled` | Remove the compiled plugins file |
| `cms:language:add <language_id>` | Add a language (Language plugin, e.g. `en_US`, `--default`, `--order`) |
| `cms:translations:download-locale` | Download translation files from github.com/botble/translations |
| `cms:icons:update` | Update the bundled icon set |
| `sitemap:indexnow` | Submit URLs to IndexNow |
| `cms:api:generate-docs` | Generate API documentation with Scribe (see [API](/cms/api)) |
| `cms:push-notification:send` / `cms:push-notification:process-scheduled` | Send push notifications / send due scheduled ones (see [API](/cms/api)) |
| `cms:language:remove [language_code]` | Remove a language (Language plugin, `--force` skips the confirmation) |
| `cms:translation:check-missing` | List missing translation keys (Translation plugin, `--locale`, `--path`) |
| `cms:translations:find-by-path <path>` | Collect the JSON translation keys used in a folder (`--save-to`, `--merge`, `--sort`) |
| `cms:translations:cleanup <reference> <target>` | Make a translation file match a reference file: remove extra keys, add missing ones (`--dry-run`, `--backup`, `--sort`) |
| `cms:location:migrate` | Add the location columns to the tables that support them (Location plugin, `--class` for one model) |
| `cms:social-login:refresh-tokens` | Refresh expired social login tokens (runs daily through the [cronjob](/cms/cronjob)) |

### Ecommerce

For products with the Ecommerce plugin. The scheduled commands need the [cronjob](/cms/cronjob).

| Command | Description | Runs |
|---------|-------------|------|
| `cms:ecommerce:cancel-pending-orders` | Cancel online-payment orders that were never paid. Works only when auto-cancel is on in **Settings** → **Ecommerce** → **Pending Orders** (`--threshold` in minutes) | every 5 minutes |
| `cms:ecommerce:release-expired-reservations` | Give back the stock and coupon uses held by unpaid online orders (`--minutes`) | every 5 minutes |
| `cms:check-abandoned-carts` | Send abandoned cart reminders (`--cleanup` removes old carts) | hourly, cleanup daily |
| `cms:cleanup-expired-carts` | Remove expired saved carts | daily |
| `cms:abandoned-carts:email` | Send a recovery email for every incomplete order that has an email address | by hand |

::: warning
`cms:abandoned-carts:email` emails all incomplete orders each time you run it, old ones included. For automatic reminders use the abandoned carts settings instead.
:::

### Job Board

For Jobcy, JobZilla and JobBox. The scheduled commands need the [cronjob](/cms/cronjob).

| Command | Description | Runs |
|---------|-------------|------|
| `cms:jobs:renew` | Renew jobs set to renew automatically | daily |
| `cms:jobs:check-expired-soon` | Email employers about jobs that expire within 3 days | daily |
| `cms:job-board:company-visibility-reminders` | Email employers 30 and 7 days before their company is hidden | daily |
| `cms:job-board:privatize-application-files` | Move CVs and cover letters stored by older versions from the public media folder to private storage (`--dry-run` only lists them). Files also used in a candidate's profile stay public | once, by hand |

### Hotel

For Miranda and Riorelax. The scheduled commands need the [cronjob](/cms/cronjob).

| Command | Description | Runs |
|---------|-------------|------|
| `hotel:cancel-abandoned-bookings` | Cancel pending bookings whose online payment can no longer be completed, so the room is free again. Cash and bank transfer bookings are never touched | hourly |
| `hotel:sync-calendars` | Sync the external calendars of rooms (`--room_id` for one room, `--notify` emails failures) | hourly |
| `hotel:invoices:mark-paid` | List pending invoices whose booking is already paid. Add `--force` to mark them paid | by hand |
