---
title: Installing an add-on
description: Step-by-step guide to install a newly bought add-on plugin on Ecommerce SaaS - upload, activate, migrate existing stores, license it once, offer it in plans and switch it on for stores.
---

# Installing an add-on

This page walks through installing an add-on plugin you bought, such as Loyalty Points,
POS Pro or E-Wallet, from the zip file to a store using it. The screenshots use
**Loyalty Points**. The steps are the same for every add-on: only the folder name and
the catalog values change.

::: tip Short version
```bash
# on the server, in the platform's root folder
php artisan cms:plugin:activate <folder>      # 2. activate on the platform
php artisan tenancy:migrate-tenants           # 3. create its tables in existing stores
```
Then **Operator console → Add-ons** (licence), **Apps & Themes** (offer it in plans), and
the store owner turns it on from **Apps**.
:::

## How it works

On a single Botble site you would install a plugin from **Admin → Plugins**. The platform
blocks that screen. A plugin is code that every store shares, so only you, the platform
owner, install it. Each store then decides whether to use it.

| Step | Who | Where |
|---|---|---|
| [1. Upload the plugin](#step-1-upload-the-plugin) | You | Server: `platform/plugins/<folder>` |
| [2. Activate it on the platform](#step-2-activate-it-on-the-platform) | You | SSH: `cms:plugin:activate` |
| [3. Create its tables in existing stores](#step-3-create-its-tables-in-existing-stores) | You | SSH: `tenancy:migrate-tenants` |
| [4. Activate the licence](#step-4-activate-the-licence) | You | Operator console → **Add-ons** |
| [5. Offer it to stores](#step-5-offer-it-to-stores) | You | Operator console → **Apps & Themes** |
| [6. Turn it on in stores](#step-6-turn-it-on-in-stores) | Store owner (or you, in bulk) | Store admin → **Apps** |
| [7. Clear caches and restart workers](#step-7-clear-caches-and-restart-workers) | You | SSH |

## Before you start

- **Ecommerce SaaS 1.0.2 or later.** The **Add-ons** screen and the per-store add-on
  support arrived in 1.0.2. **Operator console → System → System update** shows the
  installed version. If it is older, update first: see the [Upgrade guide](./upgrade.md).
- **A SaaS-ready version of the add-on.** Older builds still show licence screens to
  stores. The minimum version of each add-on is listed in
  [Add-ons Overview](./addons-overview.md#minimum-versions-for-saas-mode).
- **SSH access** to the server, or a terminal in your hosting panel (CloudPanel, aaPanel,
  cPanel Terminal...). Steps 2 and 3 are commands, and the operator console has no button for them.
- **A backup.** Step 3 changes every store's database. Back up the central database and
  the store databases first: see [Backup and restore](./backup-restore.md).
- **The purchase code** of the add-on, from your marketplace.botble.com account or your
  CodeCanyon downloads.

Folder names of the Botble add-ons:

| Add-on | Folder (`platform/plugins/...`) | Catalog values |
|---|---|---|
| POS Pro | `pos-pro` | [POS Pro](./addons-pos-pro.md#catalog-entry) |
| E-Wallet | `e-wallet` | [E-Wallet](./addons-e-wallet.md) |
| Affiliate Pro | `affiliate-pro` | [Affiliate Pro](./addons-affiliate.md) |
| Loyalty Points | `loyalty-points` | [Loyalty Points](./addons-loyalty-points.md#catalog-entry) |
| Live Chat | `live-chat` | [Live Chat](./addons-live-chat.md) |
| SMS Gateways | `sms-gateways` | [SMS Gateways](./addons-sms-gateways.md) |
| Product Gifts | `ecommerce-product-gifts` | [Product Gifts](./addons-product-gifts.md) |
| Wholesale | `ecommerce-wholesale` | [Wholesale](./addons-wholesale.md) |

## Step 1: Upload the plugin

Unzip the add-on so that its `plugin.json` ends up directly inside its own folder under
`platform/plugins/`:

```text
platform/plugins/loyalty-points/plugin.json      ✓ correct
platform/plugins/loyalty-points/loyalty-points/plugin.json   ✗ one folder too deep
```

From SSH:

```bash
cd /path/to/your/platform              # the folder that contains artisan
unzip ~/loyalty-points.zip -d platform/plugins/
ls platform/plugins/loyalty-points/plugin.json
```

You can also upload and extract the zip with your hosting panel's file manager. Then set the
same owner as the rest of the site, for example
`chown -R <site-user>:<site-user> platform/plugins/loyalty-points`.

::: info No composer step
Botble registers each plugin's classes itself, so you don't need `composer dump-autoload`.
:::

## Step 2: Activate it on the platform

```bash
php artisan cms:plugin:activate loyalty-points
```

```text
   INFO  Activate plugin successfully!
```

This activates the plugin for the platform itself: it loads its code, publishes its assets
to `public/vendor/core/plugins/` and creates its tables in the central database. It
does **not** turn it on in any store yet.

::: warning Use the command, not the admin
The operator login cannot open Botble's own **Admin → Plugins** screen, and store owners
cannot either. The command is the only way to activate a plugin on the platform.
:::

## Step 3: Create its tables in existing stores

New stores need nothing: when a store is created, every plugin on disk is migrated into
its database. **Stores that already exist** only get the add-on's tables from this
command:

```bash
php artisan tenancy:migrate-tenants --pretend -v   # report only, writes nothing
php artisan tenancy:migrate-tenants                # apply to every store
```

The `--pretend -v` run lists the pending migrations per folder. The add-on's folder should
be among them. Example output, for one store:

```text
   WARN  Pretend mode — nothing will be written.

  platform/plugins/loyalty-points/database/migrations ...................... 9
+-------+---------+-------------------------+
| Store | Result  | Detail                  |
+-------+---------+-------------------------+
| volt  | pending | 9 migration(s) pending  |
+-------+---------+-------------------------+
```

After the real run, every store shows `ok`:

```text
+-------+--------+-------------------------+
| Store | Result | Detail                  |
+-------+--------+-------------------------+
| volt  | ok     | 9 migration(s) applied  |
+-------+--------+-------------------------+

   INFO  1 store(s) migrated, 0 failure(s).
```

To try it on one store first, add `--tenants=<store id>` (repeatable). If a store's row
shows `failed` or `PARTIAL`, read its **Detail** column: one failing plugin does not stop
the other plugins or the other stores. Fix the cause and run the command again. It only
applies what is still pending.

::: danger Do not skip this step
Turning an add-on on in a store never creates tables. A store created before you
installed the add-on, and turned on without this step, gets a server error (500) on the
add-on's screens.
:::

## Step 4: Activate the licence

Open **Operator console → Apps & add-ons → Add-ons**. Every add-on you activated in
step 2 is listed with its version and licence status. Paste the purchase code and click
**Activate**.

![Add-ons screen: Loyalty Points listed as Not activated, with the purchase code field and the Activate button](./images/addon-install-addons-not-activated.png)

The row turns **Activated** and shows the last four characters of the code and the
activation date:

![Add-ons screen: Loyalty Points licence activated, masked purchase code and the Deactivate button](./images/addon-install-addons-activated.png)

- **One licence covers every store.** Stores never see a licence screen or the purchase
  code.
- The licence is bound to the platform's main domain. To move it to another
  install, click **Deactivate** here first, then activate it on the new one.
- **The add-on is missing from the list:** it is not activated on the platform (step 2),
  or its version predates the add-on contract.
- **The row says "Plugin not activated on this platform":** run step 2 again.
- **"Unknown" licence status:** the add-on's status check threw an error. The reason is in
  `storage/logs/`.

## Step 5: Offer it to stores

Installing an add-on does not show it to stores. You choose which plans include it.

1. Open **Operator console → Apps & add-ons → Apps & Themes**. The add-on appears under
   **Installed but not offered**. Click it.

   ![Apps & Themes: loyalty-points in the Installed but not offered list](./images/addon-install-catalog-not-offered.png)

2. The **Add to catalog** form opens with the type, slug, name and description already
   filled in from the plugin. Change the name or description if you want: stores
   see this wording on their **Apps** screen.

3. Fill **Where it appears**. These fields hide the add-on from stores that are not
   running it, so a missed value leaves a screen reachable:
   - **Route name prefixes:** one per line. The form only proposes prefixes that contain
     the folder name, so add the rest from the add-on's page. For Loyalty Points:
     `loyalty-points.`, `customer.loyalty-points.`, `public.loyalty-points.`
   - **Sidebar menu ids:** for Loyalty Points `cms-plugins-loyalty-points`.
   - **Settings panel item ids:** only if the add-on's page lists one.

   Each add-on page lists its values under **Catalog entry**. See the table in
   [Before you start](#before-you-start).

4. Under **Plans**, tick the plans whose stores may use the add-on, then click
   **Save plan**.

   ![Add to catalog form for Loyalty Points: route prefixes, sidebar menu id and the Pro and Business plans ticked](./images/addon-install-catalog-form.png)

The add-on is now in the catalog with the plans that include it:

![Apps & Themes catalog listing Loyalty Points under the Pro and Business plans](./images/addon-install-catalog-list.png)

::: info The catalog is opt-in
While the catalog is empty, nothing is gated. Once it has rows, a store only sees the
apps in it that its plan includes. A store with **no subscription** (created by hand,
without billing) is entitled to every catalog item. Read
[Apps and themes catalog](./usage-apps-themes.md) for the full model.
:::

## Step 6: Turn it on in stores

Offering an add-on does not switch it on in any store. There are two ways to do that.

### The store owner turns it on

In the store admin, **Apps** lists every app the store's plan includes. The new add-on
shows **Off**. The owner clicks **Turn on**:

![Store admin Apps screen: Loyalty Points is Off with a Turn on button](./images/addon-install-store-apps.png)

![Store admin Apps screen: Loyalty Points is now On](./images/addon-install-store-apps-on.png)

The add-on's menu appears in the store's sidebar immediately, and the store configures it
from there, for example **Loyalty Points → Settings**:

![Store admin sidebar with the Loyalty Points menu: Reports, Members, Member Levels, Settings](./images/addon-install-store-menu.png)

Turning an app on only changes that store's own settings. It runs no migration and
never affects another store.

### You turn it on in bulk

To switch the add-on on in every store whose plan includes it:

```bash
php artisan tenancy:backfill-plugins --enable-all            # dry run: shows who would change
php artisan tenancy:backfill-plugins --enable-all --write    # apply
```

```text
   WARN  Dry run — nothing will be written. Re-run with --write to apply.

  northwind ............................................... +loyalty-points --

   INFO  1 of 1 store(s) would change, 0 failure(s).
```

Limit it with `--tenant=<store id>` (repeatable). Without `--enable-all`, the command
only switches **off** apps that a store's plan no longer includes.

::: warning Run step 3 first
`tenancy:backfill-plugins` does not create tables. Run `tenancy:migrate-tenants` before
it, or the stores it switches on will error on the add-on's screens.
:::

## Step 7: Clear caches and restart workers

```bash
php artisan optimize:clear
php artisan queue:restart
```

`optimize:clear` drops cached config, routes and views so every request sees the new
plugin. If you normally cache routes or config in production, run `php artisan route:cache` /
`config:cache` again afterwards. `queue:restart` makes the queue workers load the new
code. Without it, add-on jobs (emails, notifications) fail until the workers restart.

If the add-on has scheduled tasks, they run through your existing `tenancy:schedule`
cron lines, once per store that has the add-on on. You don't need a new cron line if
the three lines in [Cron jobs](./cronjob.md) are in place.

## Check that it works

- **Operator console → Add-ons:** the add-on shows **Activated**.
- **Operator console → Apps & Themes:** the add-on is in the catalog, with the right plans.
- In a store on one of those plans: **Apps** lists it, and after **Turn on** its menu
  appears and its screens open.
- In a store on a plan **without** it: it is not listed under **Apps**, and its URLs
  (for example `/admin/loyalty-points/reports`) return 404.

## Updating an add-on later

1. Back up, then replace the folder in `platform/plugins/<folder>` with the new version.
2. Run the new migrations in the central database and in every store:
   ```bash
   php artisan migrate --force
   php artisan tenancy:migrate-tenants
   ```
3. `php artisan optimize:clear` and `php artisan queue:restart`.

The licence, the catalog row and each store's on/off choice are kept.

## Troubleshooting

### `cms:plugin:activate` says "This plugin is not exists"

The folder is wrong. Check that `platform/plugins/<folder>/plugin.json` exists (not
one level deeper) and that you used the folder name, not the product name.

### A store gets a 500 error on the add-on's screens

The store was created before the add-on was installed and still lacks its tables.
Run `php artisan tenancy:migrate-tenants --tenants=<store id>`.

### The add-on is not on a store's Apps screen

It is not in the catalog, its catalog row is switched off (**Offered to stores: No**), or
the store's plan is not ticked on that row. Fix it in **Operator console → Apps & Themes**.

### The add-on's pages send a signed-in owner back to the login screen

The add-on's menu shows, but every one of its pages redirects to `/admin/login` while the
rest of the store admin works. Loyalty Points 1.0.20 and E-Wallet 1.1.5 did this on
Ecommerce SaaS 1.0.3 and earlier: they read the signed-in user before the platform had
identified the store. Update the add-on to **Loyalty Points 1.0.21** or **E-Wallet
1.1.6**: download it from marketplace.botble.com and replace its folder, as in
[Updating an add-on later](#updating-an-add-on-later). Ecommerce SaaS 1.0.4 also fixes
it on the platform side, for any plugin that does the same.

### A store owner sees the add-on's licence screen

The add-on's version predates the add-on contract. Update it to the
[minimum version](./addons-overview.md#minimum-versions-for-saas-mode).

### A store without the add-on can still open one of its pages

A route prefix is missing on its catalog row. Add the prefix from the add-on's
**Catalog entry** table. For a third-party plugin, list its route names with
`php artisan route:list --name=<folder>`.

## Learn more

- [Add-ons Overview](./addons-overview.md): what add-ons are and how stores see them
- [Apps and themes catalog](./usage-apps-themes.md): the catalog and entitlement model
- [Plans and quotas](./usage-plans.md): what each plan includes
- [Add-on Developer Contract](./addons-developer-contract.md): making your own plugin SaaS-ready
