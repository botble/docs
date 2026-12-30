---
title: Changing or adding a theme
description: Change the templates of the Martfury theme, or add a theme of your own to Martfury Rust.
---

# Changing or adding a theme

A theme is a manifest, a folder of templates and a folder of public assets. The templates are
compiled into the program, so every change to them needs a rebuild
([Building from source](./building-from-source.md)).

::: info Coming from the PHP edition
Blade views become [MiniJinja](https://docs.rs/minijinja) templates. The logic of `functions/*.php`
(blocks, widgets, theme options) is written in Rust. A PHP theme or child theme cannot be
installed as it is.
:::

## Changing Martfury

| Path | What |
|---|---|
| `resources/views/themes/martfury/` | Templates. The shop's are in `ecommerce/`, the stores' in `marketplace/`, the blocks in `partials/` |
| `public/themes/martfury/` | Styles, scripts, fonts and images |
| `src/themes/martfury/` | Theme options, presets, blocks and widgets |
| `resources/lang/theme/martfury/` | Translations |

Pages load the theme's styles and scripts joined, from `public/themes/martfury/botble-rust/`:
`css/theme.css`, `css/theme-shop.css`, `js/libraries.js` and `js/theme.js`. After a change to
`css/style.css`, `js/main.js`, `js/backend.js` or a file in `plugins/`, make them again (it needs
only Python 3):

```bash
python3 scripts/bundle-martfury-assets.py
```

Rebuild, deploy and restart. For small changes to the styles use **Appearance › Custom CSS**
instead: it needs no build and survives updates.

## A new theme

Use Martfury as the model.

1. **Manifest.** Write a `ThemeManifest` in `src/themes/<id>.rs` (`id`, `name`, `description`,
   `version`, `author`, `url`, `required_plugins`). End it with `..ThemeManifest::BASE` and add it to
   `THEMES` in `src/themes/mod.rs`. Activating the theme switches its required plugins on.
2. **Views.** Put them in `resources/views/themes/<id>/` and name the folder in the manifest:

   ```rust
   views: Some(laravel::embed!("resources/views/themes/<id>")),
   ```

   The theme needs every view the program renders: the pages, the blog and all of the shop's. To
   change only some of them, make a child theme.
3. **Assets.** Public files go in `public/themes/<id>/`. `screenshot.png` there is the picture in
   **Appearance › Themes**.
4. **Options and translations.** The theme's own options are `OptionField`s with `.theme("<id>")`.
   Translations go in `resources/lang/theme/<id>/<locale>.json`.
5. **Ship it.** Rebuild, restart, then `./martfury-rust theme:activate <id>`. The options and widgets of
   the old theme that the new one can use are copied. The old theme's stay stored.

## A child theme

Set `parent: Some(&PARENT)` in the manifest to extend another theme. Views, public files, options
and translations that the child does not have come from the parent. One level only.

The full reference is `docs/adding-plugins-and-themes.md` in the source.
