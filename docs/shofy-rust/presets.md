---
title: Presets
description: The five looks of Shofy Rust - choose one, change it later, or mix them.
---

# Presets

Shofy comes with five looks: **Electronics** (the default), **Beauty**, **Fashion**, **Grocery** and
**Jewelry**. They are presets of one theme. You never install or switch a second theme.

![The five homepages: Electronics, Beauty, Fashion, Grocery and Jewelry](./images/presets.webp)

## Choose a look when you install

The installer asks you to choose a theme preset. Each one brings its own sample shop: pages, products,
menus, sliders, ads, widgets and pictures. The sample is loaded once. To start again with another
sample, install into an empty database ([Installation](./installation.md)).

## Change the look of a running shop

Go to **Appearance › Theme Options › General › Style preset**.

This changes **the look only**: the footer, the section titles, the small product cards, the header
colours, the preset's styles and the design of its blocks. Your pages, products, menus and settings stay
as they are. The sample content of the new preset is not loaded.

Because your pages stay, the homepage keeps the blocks it has. It does not become a copy of the
other preset's homepage.

## Mix the looks

You can take one part from another preset.

![The Styles tab in Theme Options](./images/presets-styles.webp)

In **Appearance › Theme Options › Styles**:

- **Footer style**
- **Section title style**
- **Small product card style**

Leave a field empty to follow the style preset.

For a single block, open the block's settings in the page editor and use **Preset design**, the
last field. These blocks have it: Product categories, Products, Product groups and Blog posts. The
Newsletter and Product categories widgets have it as well. Leave it empty to follow the style preset.

## Coming from the PHP edition

In the PHP edition the four other looks are themes of their own (`shofy-beauty`, `shofy-fashion`,
`shofy-grocery`, `shofy-jewelry`). The [migration](./migrating-from-php.md) moves such a shop to
Shofy with the matching preset. Its theme options and widgets come along.

## Good to know

- Ads placed before or after the footer show with the Electronics preset only.
- Some block fields belong to one design, for example the subtitle of Fashion's blog posts. You see
  them with every preset. Designs that do not use them ignore them.
- The preview pictures in the block editor are the same for every preset.
