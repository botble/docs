---
title: Themes
description: How themes work in Botble Rust CMS.
---

# Themes

Like plugins, themes are **compiled into the program**. A release ships with **Ripple**, the
default theme of Botble CMS. Themes cannot be uploaded, installed from the marketplace or
removed from the admin panel.

Everything you set on a theme works as in Botble PHP:

- **Appearance › Themes** lists the themes and shows the active one.
- **Appearance › Theme Options** (logo, colours, fonts, social links, homepage, cookie consent).
- **Appearance › Menus** and **Widgets**.
- **Appearance › Custom CSS / JS / HTML**.

```bash
./botble-rust theme:list
./botble-rust theme:activate ripple
```

Activating a theme switches on the plugins it needs, and copies the options and widgets of the
previous theme that the new theme can use. The previous theme's own options stay stored.

## Changing the design

- For small changes, use **Custom CSS** and **Theme Options**.
- Ripple's templates are compiled into the program, so they cannot be edited on the server.
  Change them in the source and [rebuild](./building-from-source.md).
- A theme of your own: [Adding a theme](./theme-development.md). Botble PHP themes (Blade
  templates) cannot be installed as they are.

## Coming from another Botble theme

A site moved from Botble PHP on another theme renders with Ripple. Its theme options and
widgets stay stored under the old theme's name. To copy the ones Ripple can use,
run this once (the admin panel already shows Ripple as active and has no button for it):

```bash
./botble-rust theme:activate ripple
```
