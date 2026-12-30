---
title: Presets
description: The 12 sample shops of Martfury Rust - choose one when you install, and change the look later.
---

# Presets

Martfury comes with 12 presets. A preset is a **sample shop**: homepage, products, menus, sliders, ads, widgets, pictures
and the theme options that give it its look. All presets use the same theme. You never install or switch a second theme.

![The homepages of the 12 sample shops](./images/presets.webp)

## Choose one when you install

The installer asks you to choose a theme preset ([Installation](./installation.md#in-the-browser)). The sample is
loaded once, unless you untick it.

Later the choice cannot be changed in the admin: **Appearance › Themes** only shows which preset was installed. To start
again with another sample, install into an empty database, or use the
[command](./demo-mode.md#the-sample-shops). The command replaces everything in the database.

## The presets {#the-presets}

| Preset | Id | Header style | Footer style | Homepage style | Primary color |
|---|---|---|---|---|---|
| Default (the first one) | `main` | Default | Default | Default | `#fcb800` |
| Marketplace | `marketplace` | Marketplace 1 | Default | Marketplace 1 | `#fcb800` |
| Marketplace 2 | `marketplace-2` | Marketplace 2 | Site features + link columns | Marketplace 2 | `#fcb800` |
| Marketplace 3 | `marketplace-3` | Marketplace 3 | Site features + link columns | Marketplace 3 | `#fcb800` |
| Marketplace 4 | `marketplace-4` | Marketplace 4 | Site features + link columns | Marketplace 4 | `#fcb800` |
| Technology | `technology` | Technology | Link columns + newsletter | Technology | `#0071df` |
| Electronic | `electronic` | Electronic | Default | Electronic | `#dd2400` |
| Furniture | `furniture` | Furniture | Link columns + newsletter | Furniture | `#fb7c00` |
| Organic | `organic` | Organic | Link columns + newsletter | Organic | `#5fa30f` |
| Auto Parts | `autopart` | Auto parts | Link columns + newsletter | Auto parts | `#dd2400` |
| Kids | `kids` | Kids | Site features + link columns | Kids | `#fcb800` |
| Medical | `medical` | Medicine | Contact + link columns + newsletter | Medicine | `#28afb1` |

## Change the look of a running shop

The look is made of theme options. You can change each of them at any time, and take the header of one sample and the
footer of another. Your pages, products and menus stay as they are.

In **Appearance › Theme Options**:

| Section | What to choose |
|---|---|
| **Header** | Header style |
| **Footer** | Footer style |
| **Colors and typography** | Homepage style, the colors and the font |

- **Homepage style** sets the color scheme and the style of the sections, on every page.
- The colors of the header follow the header style. Fill in a header color to use another one; leave it empty to go
  back to the style's color.

![The Homepage style option in Theme Options](./images/homepage-style.webp)

To get the look of another sample, set the values of its line in the table above.

The homepage is a page made of blocks. Its blocks do not change with these options: edit it in **Pages**
([Blocks](./themes.md#blocks)).

## Coming from the PHP edition

The presets are the same as in PHP Martfury. A shop that you [move](./migrating-from-php.md) keeps its look, because its
theme options come along.
