---
title: Presets
description: The 20 sample shops of Amerce Rust - choose one when you install, and change the look later.
---

# Presets

Amerce comes with 20 presets. A preset is a **sample shop**: homepage, products, menus, sliders, widgets, pictures and
the theme options that give it its look. All presets use the same theme. You never install or switch a second theme.

![The homepages of the 20 sample shops](./images/presets.webp)

## Choose one when you install

The installer asks you to choose a theme preset ([Installation](./installation.md#in-the-browser)). The sample is
loaded once, unless you untick it.

Later the choice cannot be changed in the admin: **Appearance › Themes** only shows which preset was installed. To start
again with another sample, install into an empty database, or use the
[command](./demo-mode.md#the-sample-shops). The command replaces everything in the database.

## The presets {#the-presets}

| Preset | Id | Header style | Footer style | Product card | Primary colour |
|---|---|---|---|---|---|
| Fashion Store (default) | `home-fashion` | Transparent overlay (centered) | Light | Standard | `#DC4646` |
| Electronics Hub | `home-electronics` | Category dropdown + classic nav | Dark | Standard | `#DC4646` |
| Furniture Store | `home-furniture` | Furniture boutique with category | Dark brand hero | Standard | `#DC4646` |
| Beauty & Cosmetics | `home-cosmetic` | Transparent overlay (variant) | Light 4-column | Standard | `#DC4646` |
| Organic & Grocery | `home-organic` | Transparent overlay (organic) | Light 4-column | Standard | `#67A453` |
| Jewelry & Watches | `home-jewelry` | Jewelry boutique | Cream features | Standard | `#C9A572` |
| Sports & Fitness | `home-sport` | Top bar + Mega menu | Dark brand hero | Slide-up | `#DC4646` |
| Sneaker Shop | `home-sneaker` | Modern minimal centered | Light | Standard | `#DC4646` |
| Audio Gear | `home-headphone` | Classic with inline search | Dark brand hero | Icon spread | `#DC4646` |
| Podcast / Pods | `home-pod` | Boxed centered | Dark brand hero | Standard | `#DC4646` |
| Baby Products | `home-baby` | Mega menu + category | Light 4-column | Standard | `#DC4646` |
| Pet Care | `home-pet-care` | Modern minimal (light) | Dark brand hero | Slide-up | `#DC4646` |
| Automotive Parts | `home-auto` | Category dropdown + classic nav | Dark | Standard | `#D32F2F` |
| Tools & Construction | `home-construction` | Simple | Dark brand hero | Standard | `#DC4646` |
| Bags & Accessories | `home-bag-accessories` | Boxed centered | Dark | Standard | `#DC4646` |
| Home Decor | `home-decor` | Classic with inline search | Minimal | Standard | `#A6896C` |
| Garden & Outdoor | `home-garden` | Top bar + Mega menu | Dark | Slide-up | `#4A7C59` |
| Wellness | `home-mental` | Category dropdown + classic nav | Dark | Standard | `#DC4646` |
| Office Equipment | `home-office-equipment` | Modern minimal (dark) | Dark | Standard | `#DC4646` |
| Fashion Modern | `home-fashion-2` | Classic with inline search | White features | Standard | `#DC4646` |

## Change the look of a running shop

The look is made of theme options. You can change each of them at any time, and take the header of one sample and the
footer of another. Your pages, products and menus stay as they are.

In **Appearance › Theme Options**:

| Section | What to choose |
|---|---|
| **Header** | Header style |
| **Footer** | Footer style |
| **Ecommerce** | Product card style |
| **Colors** | Primary, and the other colours |
| **Typography** | The fonts |

To get the look of another sample, set the values of its line in the table above.

The homepage is a page made of blocks. It does not change with these options: edit it in **Pages**. Each block has its own
styles ([Theme](./themes.md#blocks)).

## Good to know

- The three "Transparent overlay" headers lie over the top of the homepage, so they need a big picture there. Other pages
  show them on a plain background.
- Colours of the top bar and of the main bar are options of their own. The colours of the main bar count only with
  **Override main bar colors** on.
- The samples keep their pictures in the media library. Most of them are placeholders: replace them.

## Coming from the PHP edition

The presets are the same as in PHP Amerce. A shop that you [move](./migrating-from-php.md) keeps its look, because its
theme options come along.
