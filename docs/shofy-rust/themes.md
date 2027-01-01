---
title: Theme
description: The Shofy theme - options, menus, widgets and custom code.
---

# Theme

Shofy Rust has one theme, **Shofy**, with five looks: Electronics, Beauty, Fashion, Grocery and
Jewelry. How to choose and mix them is on its own page: [Presets](./presets.md).

The theme is **compiled into the program**. Themes cannot be uploaded, installed from the
marketplace or removed in the admin panel.

## Where to change what

| You want to change | Go to |
|---|---|
| The look, logo, colours, fonts, header, footer, social links, homepage | **Appearance › Theme Options** |
| The menus in the header and footer | **Appearance › Menus** |
| The blocks in the footer and sidebars | **Appearance › Widgets** |
| A page made of blocks, such as the homepage | **Pages**, then the page's editor |
| The big pictures at the top of the homepage | **Simple Sliders** |
| Small design changes | **Appearance › Custom CSS** |
| The addresses of the cart, checkout and other shop pages | **Appearance › Theme Options**, the ecommerce addresses |

A shop page may not use the address of the admin area or of the program's own paths (`api`,
`ajax`, `storage`, `themes`, `vendor`, `up`). Such an address is ignored and the page keeps its
default one.

## Fonts

You can choose any Google font. The fonts of the five looks come with the program. Your server downloads
another font once, the first time a page needs it, and serves it itself, so your visitors' browsers ask Google
for nothing. Until the download is done, pages show a similar font. The server needs access to
`fonts.googleapis.com` and `fonts.gstatic.com` for this.

## Changing the templates

The theme's templates are compiled into the program, so they cannot be edited on the server.
Change them in the source code and [rebuild](./building-from-source.md). A theme of your own:
[Adding a theme](./theme-development.md). PHP themes (Blade templates) cannot be installed.
