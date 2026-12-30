---
title: Plugins
description: How plugins work in Amerce Rust - activate, deactivate and remove.
---

# Plugins

## How plugins work

In the PHP edition a plugin is a folder of PHP files you upload. In Amerce Rust every plugin is
**compiled into the program**. There is nothing to upload and no marketplace: a release comes
with all of its plugins, and you switch them on and off.

What stays the same: **Plugins** in the admin panel lists them with the same cards, and a plugin
that is off adds nothing to the site. Its menu items, settings pages, shortcodes, widgets and
routes disappear (its URLs answer 404) and its data stays in the database.

![The Plugins page](./images/plugins.webp)

A plugin of your own is Rust code added to the source, followed by a rebuild:
[Adding a plugin](./plugin-development.md). PHP plugins cannot be installed.

## Included plugins

**The shop**

| Plugin | Id | Needs |
|---|---|---|
| Ecommerce | `ecommerce` | |
| Payment (COD and bank transfer) | `payment` | |
| Stripe Payment Gateway | `stripe` | Payment |
| PayPal Payment Gateway | `paypal` | Payment |
| Mollie Payment Gateway | `mollie` | Payment |
| Paystack Payment Gateway | `paystack` | Payment |
| Razorpay Payment Gateway | `razorpay` | Payment |
| SslCommerz Payment Gateway | `sslcommerz` | Payment |
| Shippo | `shippo` | Ecommerce |
| Sale Popup | `sale-popup` | |
| FOB Product Size Guide | `fob-product-size-guide` | Ecommerce |
| Marketplace | `marketplace` | Ecommerce |
| PayPal Payout | `paypal-payout` | Marketplace, Payment, PayPal |
| Stripe Connect | `stripe-connect` | Marketplace, Payment, Stripe |

PayPal Payout and Stripe Connect pay the vendors of a [marketplace](./marketplace.md#payouts).

**The site**

| Plugin | Id |
|---|---|
| Ads | `ads` |
| Analytics | `analytics` |
| Announcement | `announcement` |
| Audit Log | `audit-log` |
| Backup | `backup` |
| Blog | `blog` |
| Captcha | `captcha` |
| Contact Form | `contact` |
| Cookie Consent | `cookie-consent` |
| FAQ | `faq` |
| Gallery | `gallery` |
| Language | `language` |
| Language Advanced (needs Language) | `language-advanced` |
| Location | `location` |
| Newsletter | `newsletter` |
| Request Log | `request-log` |
| Simple Slider | `simple-slider` |
| Social Login | `social-login` |
| Testimonial | `testimonial` |
| Translation | `translation` |

These are the plugins that come with PHP Amerce 1.0.13, 1.0.14 and 1.0.15.

## Product size guides

The plugin **FOB Product Size Guide** shows a table of sizes on the product page. Its menu is **Product Size Guides**:

1. **Size Guide Headers**: the names of the columns, for example Size, Chest or Waist. A name can be translated.
2. **Size Guides**: create a guide. Give it a name, a description and a picture if you like, and fill in the
   **Table Builder**: **Add Column** and choose a header, then **Add Row** for each size.
3. Open a product, a category or a brand and choose the guide in the box **Product Size Guide**.

A product shows its own guide. Without one it shows the guide of the first of its categories that has one, and then
the guide of its brand. Only published guides are shown.

![A size guide in the admin](./images/size-guide-admin.webp)

![The same guide on a product page, in a popup](./images/size-guide-shop.webp)

**Product Size Guides › Settings** says how the guide is shown:

| Setting | Meaning |
|---|---|
| Display Mode | **Inline**: the table is on the page. **Popup (Modal)**: a link opens it. **Conditional**: a table with more rows than the **Row Threshold** opens in a popup, a shorter one is on the page |
| Button Text, Modal Title | The text of the link and the title of the popup |
| Expanded by Default | For Inline: whether the table is open when the page loads |
| Show Image | The guide's picture above the table |
| Colours, Table Styles, Font Size, Border Radius | The look of the table |

The theme has two options for it in **Appearance › Theme Options › Ecommerce**. **Size guide URL** is the page to link to
for a product without a guide. **Enable Product Size Guide** switches this link and the popup's link on and off. It does not
hide a table that is shown inline: for that, take the guide off the product, category or brand, or switch the plugin off.

## Activate and deactivate

**In the admin:** **Plugins**, then **Activate** or **Deactivate** on the plugin's card. No
rebuild and no restart are needed.

**From the console:**

```bash
./amerce-rust plugin:list
./amerce-rust plugin:activate announcement
./amerce-rust plugin:deactivate announcement
./amerce-rust plugin:activate:all
```

Rules:

- A plugin that another active plugin needs cannot be switched off. Language cannot be
  deactivated while Language Advanced is on.
- A plugin that needs another one is refused until that one is active: activate Language
  before Language Advanced.
- A plugin whose tables are missing cannot be activated: run `./amerce-rust migrate --force`
  first. This happens after an update that adds a plugin, or after its data was removed.
- Deactivating a plugin the theme uses hides what the theme renders from it until it is activated
  again. With Ecommerce off there is no shop at all: no products, no cart, no checkout.

## Remove

**Remove** deletes a plugin's **data**: its tables, settings, slugs, menu items and permission
flags. The plugin itself stays in the program and shows up again as a fresh, deactivated plugin.

::: danger
Removing a plugin's data cannot be undone. [Back up](./backup.md) the database first.
:::

Ecommerce cannot be removed while a plugin that needs it (Marketplace, the gateways) still has
data. Remove those first.

**In the admin:** the **Remove** button on the plugin's card. An active plugin is switched off
first.

**From the console**, the plugin must be deactivated first, and without `--force` the command
only lists what it would delete:

```bash
./amerce-rust plugin:deactivate announcement
./amerce-rust plugin:remove announcement            # dry run
./amerce-rust plugin:remove announcement --force
```

To use the plugin again:

```bash
./amerce-rust migrate --force        # creates its tables again
./amerce-rust plugin:activate announcement
```

## Demo mode

With `CMS_DEMO_MODE_ENABLED=true` plugins cannot be switched or removed from the admin panel.
