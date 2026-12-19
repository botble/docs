---
title: Adding a theme
description: Add a theme to Botble Rust CMS or change Ripple's templates.
---

# Adding a theme

A theme is a manifest, a folder of templates and a folder of public assets. Templates are
compiled into the program, so every change to them needs a rebuild
([Building from source](./building-from-source.md)).

::: info Coming from Botble PHP
Blade views become [MiniJinja](https://docs.rs/minijinja) templates, and the logic of
`functions/*.php` (shortcodes, widgets, theme options) is registered in Rust. A PHP theme
cannot be installed as it is.
:::

## Changing Ripple

Edit the templates in `resources/views/themes/ripple/` and the assets in
`public/themes/ripple/`, rebuild, deploy. For CSS-only changes use **Appearance › Custom CSS**
instead: it needs no build and survives updates.

## A new theme

Ripple (`src/themes/mod.rs`, `resources/views/themes/ripple/`, `public/themes/ripple/`) is the
model.

1. **Manifest.** Add a `ThemeManifest` to `src/themes/mod.rs` (`id`, `name`, `description`,
   `version`, `author`, `url`, `required_plugins`) and add it to `THEMES`. Activating the theme
   switches its required plugins on.
2. **Views.** Put them in `resources/views/themes/<id>/` and register the folder in
   `src/app.rs`:

   ```rust
   views.namespace("theme-<id>", laravel::embed!("resources/views/themes/<id>"));
   ```

   `theme::page` always means the active theme's view, so the theme needs at least the views the
   app renders: `index`, `page`, `404`, `500`, `503`, the blog's `post`, `category`, `tag`,
   `search`, `loop`, and the widget and shortcode partials Ripple has.
3. **Assets.** Public files go in `public/themes/<id>/`; `screenshot.png` there is the card
   image in **Appearance › Themes**.
4. **Options and translations.** Options of this theme only are `OptionField`s with
   `.theme("<id>")`; shared ones (site title, logo, homepage) apply to every theme. Translations
   go in `resources/lang/theme/<id>/<locale>.json`.
5. **Ship it.** Rebuild, restart, then `./botble-rust theme:activate <id>` or
   **Appearance › Themes**. The options and widgets of the previous theme that the new theme can
   use are copied; the previous theme's stay stored.

::: warning Current limit
Sidebars, menu locations, the theme option fields and some widget markup are still Ripple's. A
second theme with other sidebars or menu locations needs those moved into the theme first.
:::
