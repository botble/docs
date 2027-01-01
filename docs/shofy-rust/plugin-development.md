---
title: Adding a plugin
description: Write a plugin for Shofy Rust and compile it into the program.
---

# Adding a plugin

A plugin is a folder of Rust code under `src/plugins/`. It is compiled into the program, then
switched on and off in the admin like any other plugin. Read
[Building from source](./building-from-source.md) first.

::: info Coming from the PHP edition
There is no `add_filter` / `add_action`. A plugin extends the CMS through its **manifest** (the
`plugin.json` of the PHP edition) and through the **registry** (`AdminRegistry`,
`src/core/base/registry.rs`): one registration call per thing it adds. PHP plugins cannot be
loaded: their logic has to be written again in Rust, and their Blade views become MiniJinja
templates.
:::

Use the blog (`src/plugins/blog/`) as the model.

## Steps

1. **Folder and id.** Create `src/plugins/<id>/mod.rs`. The id is the value stored in the
   `activated_plugins` setting. If the plugin exists in the PHP edition, keep its id and its table
   names, so a PHP site's data is read as it is.
2. **Manifest.** A `PluginManifest` with `id`, `name`, `description`, `version`, `author`, `url`
   and `requires` (ids of plugins that must be active first).
3. **Migrations.** Put them in `database/migrations/<id>/`, declare the folder with
   `laravel::db::migrations!(pub fn migrations = "database/migrations/<id>")`, pass that function
   as the manifest's `migration_set` and list the file names, without `.rs`, in its `migrations`.
   Guard every `CREATE TABLE` with `has_table`: a database that came
   from the PHP edition already has the tables. A plugin whose migrations have not run cannot be
   activated.
4. **What it adds.** Register permissions, menu items, settings pages, shortcodes, widgets and
   theme options in the manifest's `module`, each with the plugin's id as **owner**
   (`.owner(OWNER)`): switching the plugin off then hides all of them. Routes go in
   `admin_routes`, `public_routes` (no cookie, cacheable) and `session_routes` (public URLs that
   need a session). They answer 404 while the plugin is off.
5. **What Remove deletes.** List the plugin's tables in `tables` and its setting keys in
   `settings_keys`.
6. **Views and translations.** Views go in `resources/views/plugins/<id>/`, translations in
   `resources/lang/plugins/<id>/<locale>.json`. See [Translations](#translations).
7. **Compile it in.** Add `pub mod <id>;` and `&<id>::MANIFEST` to `PLUGINS` in
   `src/plugins/mod.rs`.
8. **Ship it.**

   ```bash
   cargo build --release
   ./shofy-rust migrate --force
   # restart the service
   ./shofy-rust plugin:activate <id>      # or Plugins in the admin
   ```

## Translations

Each plugin keeps its translations in its own folder, one file per language. The folder name is the
`id` in the plugin's manifest:

```
resources/lang/plugins/my-plugin/en.json
resources/lang/plugins/my-plugin/fr.json
```

Start the file with your groups, without a `plugins/my-plugin` level around them:

```json
{
    "settings": {
        "title": "My plugin",
        "saved": "Saved :name"
    }
}
```

Read a line with its full key:

```rust
lang::trans("plugins/my-plugin::settings.title", &[])
```

- A line missing in a language shows in English, so keep `en.json` complete.
- Do not put your keys in `resources/lang/rust/`. Those files hold the lines of the CMS and win over
  the plugin's.
- Translations are compiled into the program: rebuild after changing them.

## Scripts in the admin

The browser runs an inline `<script>` or `<style>` in the admin only when it has the page's nonce. Print it like
this in your view:

```html
<script{% if csp_nonce() %} nonce="{{ csp_nonce() }}"{% endif %}>
    // your code
</script>
```

Attributes such as `onclick` and scripts from other sites are blocked too. While you look for the cause,
[`ADMIN_CSP=report-only`](./configuration.md#application) lists in the browser console what would be blocked and lets it run.

## Working with other modules

A few of the registry's entry points (the full table is in
`docs/adding-plugins-and-themes.md`):

| You want to | Register |
|---|---|
| Translate your records per language | `admin.translatable(&MODEL)` |
| Give a record type its own public URL | `admin.content_type(OWNER, REFERENCE_TYPE)` and a slug type |
| Show a box on page and post forms | a `ContentBox` |
| Add a tab on page and post forms | `admin.form_tab(...)` |
| Print markup on every public page | `admin.public_head` / `public_body` / `public_footer` |
| Let a captcha guard your form | `admin.guarded_form(...)` |
| Add an importer or exporter | `admin.data_sync_item(...)` |
| Add sample content | `admin.sample_seeder(...)` |

When no entry point fits, add one to the registry in core rather than calling your plugin from
core.

## The dependency rule

Core (`src/core`, `src/packages`, `src/themes`, `src/app.rs`, the seeders) never names a plugin,
and a plugin names another plugin only when its manifest lists it in `requires`.
`tests/architecture.rs` fails when this is broken. It is what keeps every plugin removable.

## Tests

Name test files after the plugin: `tests/<id>_*.rs` (`_` for `-` in the id).

## Removing a plugin from the code

```bash
./shofy-rust plugin:deactivate <id>
./shofy-rust plugin:remove <id> --force      # its data: no undo
scripts/remove-plugin.sh <id> --dry-run
scripts/remove-plugin.sh <id>                 # its code, migrations, views, assets, tests
cargo build --release                         # then restart
```

The script refuses while another plugin requires the id.

It also refuses while the theme's own code uses the plugin, and lists the files to change first:

- **marketplace**: delete `src/themes/shofy/shop/stores.rs` and its two lines in `src/themes/shofy/shop/mod.rs`,
  and the folders `marketplace/` and `partials/shortcodes/marketplace-stores/` in `resources/views/themes/shofy/`.
  In that folder's `ecommerce/includes/product/store.html` and `ecommerce/includes/product-detail.html`, take out
  the `{% with store … %}` part.
- **ads**: put this in `src/themes/shofy/ads.rs` instead of what is there. The shop's sections then show no ads:

  ```rust
  use crate::core::base::registry::AdminRegistry;

  pub fn register(_: &mut AdminRegistry) {}

  pub async fn ad_key_choices() -> laravel::Result<Vec<(String, String)>> {
      Ok(Vec::new())
  }

  pub async fn plugin_active() -> laravel::Result<bool> {
      Ok(false)
  }

  pub async fn items_by_ids(_: &[i64]) -> laravel::Result<Vec<serde_json::Value>> {
      Ok(Vec::new())
  }

  pub async fn item_by_key(_: Option<&str>) -> laravel::Result<Option<serde_json::Value>> {
      Ok(None)
  }
  ```

- **ecommerce**: the Shofy theme is a shop theme and cannot do without it. To keep the shop off, switch the
  plugin off in the admin instead.
