---
title: Plugins
description: How plugins work in Martfury Rust - activate, deactivate and remove.
---

# Plugins

## How plugins work

In the PHP edition a plugin is a folder of PHP files you upload. In Martfury Rust every plugin is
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
| Marketplace | `marketplace` | Ecommerce |
| PayPal Payout | `paypal-payout` | Marketplace, Payment, PayPal |
| Stripe Connect | `stripe-connect` | Marketplace, Payment, Stripe |

PayPal Payout and Stripe Connect pay the vendors of a [marketplace](./marketplace.md#payouts).

**The site**

| Plugin | Id |
|---|---|
| Ads | `ads` |
| Analytics | `analytics` |
| Audit Log | `audit-log` |
| Backup | `backup` |
| Blog | `blog` |
| Captcha | `captcha` |
| Contact Form | `contact` |
| Cookie Consent | `cookie-consent` |
| FAQ | `faq` |
| Language | `language` |
| Language Advanced (needs Language) | `language-advanced` |
| Location | `location` |
| Newsletter | `newsletter` |
| Simple Slider | `simple-slider` |
| Social Login | `social-login` |
| Testimonial | `testimonial` |
| Translation | `translation` |

These are the plugins that come with PHP Martfury 1.41.14.

## Activate and deactivate

**In the admin:** **Plugins**, then **Activate** or **Deactivate** on the plugin's card. No
rebuild and no restart are needed.

**From the console:**

```bash
./martfury-rust plugin:list
./martfury-rust plugin:activate faq
./martfury-rust plugin:deactivate faq
./martfury-rust plugin:activate:all
```

Rules:

- A plugin that another active plugin needs cannot be switched off. Language cannot be
  deactivated while Language Advanced is on.
- A plugin that needs another one is refused until that one is active: activate Language
  before Language Advanced.
- A plugin whose tables are missing cannot be activated: run `./martfury-rust migrate --force`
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
./martfury-rust plugin:deactivate faq
./martfury-rust plugin:remove faq            # dry run
./martfury-rust plugin:remove faq --force
```

To use the plugin again:

```bash
./martfury-rust migrate --force        # creates its tables again
./martfury-rust plugin:activate faq
```

## Demo mode

With `CMS_DEMO_MODE_ENABLED=true` plugins cannot be switched or removed from the admin panel.
