---
title: Theme
description: The Amerce theme - options, header and footer styles, blocks, widgets and menus.
---

# Theme

Amerce Rust has one theme, **Amerce**. Its 20 sample shops are on their own page: [Presets](./presets.md).

The theme is **compiled into the program**. Themes cannot be uploaded, installed from the
marketplace or removed in the admin panel.

## Where to change what

| You want to change | Go to |
|---|---|
| Logo, colours, fonts, header, footer, social links, shop pages | **Appearance › Theme Options** |
| The menus | **Appearance › Menus** |
| The blocks in the footer and sidebars | **Appearance › Widgets** |
| A page made of blocks, such as the homepage | **Pages**, then the page's editor |
| The big pictures at the top of the homepage | **Simple Sliders**, when the homepage starts with a slider |
| Small design changes | **Appearance › Custom CSS** |
| The addresses of the cart, checkout and other shop pages | **Appearance › Theme Options › Ecommerce URLs** |

A shop page may not use the address of the admin area or of the program's own paths (`api`,
`ajax`, `storage`, `themes`, `vendor`, `up`). Such an address is ignored and the page keeps its
default one.

## Theme options

| Section | What you find there |
|---|---|
| General | Site title, homepage, **Default theme mode**: Light, Dark or System (auto) |
| Logo | The logo, the favicon and **Logo (dark mode)** |
| Typography | Five fonts (Primary, Heading, Secondary, Display, Accent) and the text sizes |
| Header | Header style, top bar, sticky header, offers, popular search keywords |
| Colors | Primary, secondary, text, links, borders, sale |
| Footer | Footer style and width, payment icons, titles, newsletter text, address, social addresses |
| Ecommerce | Product cards, the product list, the product page |
| Store & Contact | Contact data, business hours, the map, the list of your stores |
| Miscellaneous | Preloader, scroll-to-top button, page sidebar |

### Header

![The header styles in Theme Options](./images/theme-options.webp)

There are 14 header styles:

| | | |
|---|---|---|
| Simple | Top bar + Mega menu | Transparent overlay (centered) |
| Boxed centered | Modern minimal (light) | Modern minimal (dark) |
| Category dropdown + classic nav | Mega menu + category | Classic with inline search |
| Furniture boutique with category | Modern minimal centered | Jewelry boutique |
| Transparent overlay (variant) | Transparent overlay (organic) | |

Some options belong to one style, as their names say: **Special offers text (Header 10)** and
**Announcement slides (Header 13)**. The numbers are the order of the styles in the list. The top bar shows its
**Top bar slides**, one a line. Without lines there is no top bar.

### Footer

There are 9 footer styles: Light, Dark, Dark variant, Stacked, Dark brand hero, Cream features, Light 4-column, White features and Minimal. **Marquee text** shows in the style "Dark", **Hero brand text** in
"Dark brand hero". The columns of the footer are [widgets](#widgets).

### Product cards and the product list

- **Product card style**: Standard, Slide-up, Image overlay, 3D flip or Icon spread.
- **Shop page layout**: Default, Left Sidebar, Right Sidebar, Full Width or Sub Collection swiper.
- **Filter position**: Sidebar, Drawer, Dropdown or Hidden (no filters).
- **Pagination style**: Numbered, Load more or Infinite scroll.
- **Products per row**, for desktop, tablet and mobile, and **Products per page**.
- **Enable Quick View**, **Enable Quick Shop** and **Show color swatches on product card**.

### Product page

- **Product gallery layout**: Default, Right Thumbnail, Bottom Thumbnail, Grid, Grid 2 or Stacked.
- **Product description style**: Tabs or Accordion.
- **Live viewers count**: the number in "people are viewing this". It is a fixed number that you type, not a count of
  visitors. 0 hides the line.
- **Free-shipping threshold**: the amount for the free shipping bar in the cart. 0 switches it off. It is only the bar:
  the free shipping itself is a [shipping rule](./shipping.md) or a coupon.
- Size guides: [Product size guides](./plugins.md#product-size-guides).

## Pages with a design of their own

| Page | Where it comes from |
|---|---|
| Contact | A page with the address `contact-us` or `contact` shows the contact data of **Store & Contact**, the map and the form |
| Our stores | A page with the address `our-stores` or `our-store` lists the **Store locations** of **Store & Contact** |
| `/brands`, `/collections` | All brands, and the main categories. They are always there while the shop is on |

A page has one of these templates: Default, Homepage, Full Width, Landing, Without Layout, Blog with Sidebar, Blog
without Sidebar.

## Blocks {#blocks}

The page editor adds these blocks with **UI Blocks**. Most have several styles: choose one in the block's settings.
A block whose plugin is off is not offered and shows nothing.

![The window with the blocks](./images/page-blocks.webp)

| Group | Blocks |
|---|---|
| Top of a page | Hero Slideshow, Parallax Banner, Hero Grid (Asymmetric 1+2), Hero + Stats Counter, Page Title Banner, Simple Slider |
| Banners | Banner with Countdown, Banner Collection, Feature Callout Quad, Banner Duo (2-up grid), Banner Duo Bottom (2-up text-below), Countdown + Banner Quad, Banner with Image & Text, Infinity Marquee |
| Products | Ecommerce Products, Ecommerce: Product groups, Ecommerce: Flash sale, Ecommerce: Coupons, Ecommerce: Recently viewed products, Tab Product Showcase, Gear Bundle, Lookbook with Hotspots, Product Feature with Zoom, Banner with Product Thumbs, Banner + Products Composite, Banner with Step Features + Products |
| Categories and brands | Ecommerce: Categories, Categories Grid, Ecommerce: Collections, Ecommerce: Brands, Brand Logos |
| Vendors | Marketplace: Vendors |
| About you | Site Features, Image + Accordion, Testimonials, Testimonials (image-side card), Team Members, Team Members (social-hover card), Image Gallery, Before / After Image |
| Texts and forms | FAQ List, FAQ List with Sidebar, Terms / Policy Sections, Banner + Contact Form, Newsletter CTA, Blog Posts, Instagram Feed |

- **Instagram Feed** shows the pictures of a gallery you choose from the Gallery plugin. It does not connect to Instagram.
- Coupons, flash sales, collections and products show only while they are published and running.

## Widgets {#widgets}

There are 16 places: Header Top, Blog Sidebar, Footer Top, Footer Features, Footer Company Menu, Footer Customer
Menu, Footer Bottom, Product Details, and a place above and below the product list for all products, a category, a brand
and a tag. Header Top replaces the top bar slides of the theme options.

The theme's own widgets are About Me, posts, categories, tags and search for the blog, and Footer Features, Footer
Menu, Header Controls, Main Menu, Newsletter, Site Copyright, Site Information, Site Logo, Social Links, Payment Methods,
Product Categories, Product Delivery & Return and Sidebar Bullets.

## Menus

The theme has one menu place, the **main menu**. The menus of the footer are **Footer Menu** widgets.

## Fonts

You can choose any Google font. The fonts of the samples (DM Sans, Urbanist, Outfit, Kumbh Sans and Red Hat Display) come
with the program. Your server downloads another font once, the first time a page needs it, and serves it itself, so your
visitors' browsers ask Google for nothing. Until the download is done, pages show a similar font. The server needs
access to `fonts.googleapis.com` and `fonts.gstatic.com` for this.

These five fonts have no Vietnamese and no Arabic letters: the visitor's own system font shows them. For a shop in one of
these languages choose a font that has them.

## Changing the templates

The theme's templates are compiled into the program, so they cannot be edited on the server.
Change them in the source code and [rebuild](./building-from-source.md). A theme of your own:
[Adding a theme](./theme-development.md). PHP themes (Blade templates) cannot be installed.
