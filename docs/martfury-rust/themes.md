---
title: Theme
description: The Martfury theme - options, header and footer styles, blocks, widgets, ads and menus.
---

# Theme

Martfury Rust has one theme, **Martfury**. Its 12 sample shops are on their own page: [Presets](./presets.md).

The theme is **compiled into the program**. Themes cannot be uploaded, installed from the
marketplace or removed in the admin panel.

## Where to change what

| You want to change | Go to |
|---|---|
| Logo, colors, font, header, footer, social links, popup | **Appearance › Theme Options** |
| The menus | **Appearance › Menus** |
| The blocks in the footer and sidebars | **Appearance › Widgets** |
| A page made of blocks, such as the homepage | **Pages**, then the page's editor |
| The big pictures at the top of the homepage | **Simple Sliders** |
| The banners | **Ads** |
| Small design changes | **Appearance › Custom CSS** |
| The addresses of the cart, checkout and other shop pages | **Appearance › Theme Options › Ecommerce URLs** |

A shop page may not use the address of the admin area or of the program's own paths (`api`,
`ajax`, `storage`, `themes`, `vendor`, `up`). Such an address is ignored and the page keeps its
default one.

## Theme options

| Section | What you find there |
|---|---|
| General | Site title, homepage, preloader, back to top button, 404 picture, newsletter popup, address and email, the "Sell on" link |
| Logo | The logo and the favicon |
| Header | Header style, top bar, icons, hotline, search keywords, promotion strip |
| Footer | Footer style, texts of the newsletter and social links, the row of site features |
| Colors and typography | Homepage style, all colors, the font |
| Product features | Up to five lines with an icon on the product page |
| Contact info boxes | Six boxes for the block of the same name |
| Bottom Bar Menu | The menu at the bottom of the screen on phones: texts and their size |
| Ecommerce | Pictures of the accepted payment methods, featured brands and recommended items on the products page |

### Header

![The header styles in Theme Options](./images/theme-options.webp)

The header styles are Default, Organic, Marketplace 1 to 4, Technology, Electronic, Furniture, Auto parts, Kids and Medicine.

The options for the top bar, the **Recently viewed** menu, the hotline and the icons of compare, wishlist, cart and account
have three values: **Style default** keeps what the header style shows, **Show** and **Hide** overrule it. They apply to the desktop
header.

![The header options with the three values](./images/header-options.webp)

The **Header promotion** options make a strip with a picture, a link, a discount, a title and a code. Without a title only
the picture is shown.

### Footer

The footer styles are Default, Link columns + newsletter, Site features + link columns, and Contact + link columns +
newsletter. **Footer site features** are the items of the row in the style Site features + link
columns. The columns of links are
[widgets](#widgets).

### Newsletter popup

**General** holds the popup: on or off, picture, title, description and the delay in seconds. An empty delay means 10 seconds.
The popup needs the Newsletter plugin.

### Facebook

**Theme Options** has a part for Facebook too: the page and app ids, and comments in posts and products.

## Blocks {#blocks}

The page editor adds these blocks with **UI Blocks**. Several have more than one style: choose it in the block's settings. A
block whose plugin is off is not offered and shows nothing.

![The window with the blocks](./images/page-blocks.webp)

| Group | Blocks |
|---|---|
| Products | Featured products, Trending Products, Product Collections, Product category products, Products of category, Product box (tabs + recommended), Flash sale, Deal hot + best sellers, Recently viewed strip, Customer Recently Viewed Products |
| Categories and brands | Featured Product Categories, Categories box, Search trending, Featured Brands, Brands + testimonial |
| Vendors | Marketplace Stores |
| Pictures and ads | Simple Slider, Theme ads, Image link grid, Coming soon |
| About you | Site features, Contact info boxes, Testimonials, FAQs, Blog posts |
| Forms | Newsletter Form, Download Apps |

- **Simple Slider** has five styles. All but **Full width with caption** can show ads beside the slides. That one shows the
  subtitle and the button label you give a slide.
- **Coming soon** is a countdown to the time you enter.
- **Download Apps** shows the links to your apps. A visitor can have them sent by email. The text of that email is in
  **Settings › Email**, **Download apps**. One address gets it at most three times in ten minutes.
- **Flash sale** and **Deal hot + best sellers** show nothing when the sale is over or not published.
- A block lists at most 100 products.

## Widgets {#widgets}

The places are the **Footer sidebar**, the **Bottom Footer sidebar** and the sidebar of the blog. The theme's own widgets are
Custom Menu, Product Categories, Blog Categories, Blog Search, Recent posts and the tags of the blog.

## Menus

| Place | Used by |
|---|---|
| Main menu | All headers |
| Header category navigation | The headers Marketplace 2, Technology, Electronic and Auto parts, for the links beside the categories. Without a menu there they use the main menu |

A menu item can have an icon or a picture.

## Ads

Create the banners in **Ads** and choose them in the settings of the Simple Slider and Theme ads blocks. An ad with the location
**Product sidebar** shows beside the product on the product page.

## Page templates

Default, Blog Sidebar, Full width, Homepage and Coming soon.

## Fonts

You can choose any Google font. The theme's own font, Work Sans, comes with the program. Your server downloads another font once, the first time a page needs it, and serves it itself, so your
visitors' browsers ask Google for nothing. Until the download is done, pages show a similar font. The server needs
access to `fonts.googleapis.com` and `fonts.gstatic.com` for this.

## Changing the templates

The theme's templates are compiled into the program, so they cannot be edited on the server.
Change them in the source code and [rebuild](./building-from-source.md). A theme of your own:
[Adding a theme](./theme-development.md). PHP themes (Blade templates) cannot be installed.
