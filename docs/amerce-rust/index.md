---
title: Amerce Rust
description: Amerce, the online shop, rebuilt in Rust - the same admin panel, database and URLs, shipped as one program.
---

# Amerce Rust

## Introduction

Amerce Rust is the online shop Amerce, rebuilt in Rust on [Laravel for Rust](https://laravel.com/rust/docs).
It keeps what you know from the PHP edition:

- the same admin panel, menus and admin URLs,
- the same database tables and columns,
- the same shop URLs and the same design, with its 20 sample shops, from fashion and electronics to
  furniture and pet care ([Presets](./presets.md)).

What changes is underneath. The whole shop is **one program** (`amerce-rust`). There is no PHP and
no Composer: you start the program and put nginx in front of it.

By: [Botble Technologies](https://botble.com)

Email: [contact@botble.com](mailto:contact@botble.com)

Amerce Rust is sold on [marketplace.botble.com](https://marketplace.botble.com) only.

## Try it first

Five of the 20 sample shops have a demo. Everything you change there is put back every two hours.

| Sample shop | Demo |
|---|---|
| Fashion Store | [amerce-rust.botble.com](https://amerce-rust.botble.com) |
| Electronics Hub | [amerce-rust-electronics.botble.com](https://amerce-rust-electronics.botble.com) |
| Furniture Store | [amerce-rust-furniture.botble.com](https://amerce-rust-furniture.botble.com) |
| Beauty & Cosmetics | [amerce-rust-cosmetic.botble.com](https://amerce-rust-cosmetic.botble.com) |
| Organic & Grocery | [amerce-rust-organic.botble.com](https://amerce-rust-organic.botble.com) |

The admin panel of a demo is at `/admin`, with the sign-in already filled in. The demos show photos. The sample shops in
the download have grey placeholders in the same sizes, because we may not pass the photos on.

## What you can do with it

- **Sell** products with variations, options, digital files, license codes, flash sales, discounts and labels.
- **Take payments** by cash on delivery, bank transfer, Stripe, PayPal, Mollie, Paystack, Razorpay
  and SSLCommerz ([Payments](./payments.md)).
- **Ship** with your own rules or with live rates from Shippo ([Shipping](./shipping.md)).
- **Handle orders**, returns, refunds, invoices and shipping labels ([Orders](./orders.md),
  [Invoices and labels](./invoices.md)).
- **Move data** in and out with CSV and Excel files ([Import and export](./import-export.md)).
- **Open the shop to vendors** with their own stores, orders and payouts ([Marketplace](./marketplace.md)).
- **Show size guides** on your products ([Product size guides](./plugins.md#product-size-guides)).
- **Connect an app of your own** through the [REST API](./api.md).

## Is it for you?

| | Amerce (PHP) | Amerce Rust |
|---|---|---|
| Hosting | Shared hosting or VPS | **VPS or dedicated server only** |
| Runtime | PHP and a web server | One program behind nginx |
| Database | MySQL or MariaDB | MySQL 8.0.19+ or MariaDB 10.6+ |
| Plugins and themes | Uploaded or installed from the marketplace | Compiled into the program |
| Extending | PHP plugins and hooks | Rust code, then a rebuild (source code included) |

::: warning The framework is in beta
Laravel for Rust, the framework under Amerce Rust, is still in beta. Place test orders with your own products, taxes and
payment methods before you open. Code of your own may need changes between versions.
:::

Choose the Rust edition when you run your own server. Stay on the PHP edition when you need
shared hosting, a PHP plugin that is not [included here](./plugins.md#included-plugins), or another
theme.

Amerce Rust is a separate product with its own license. A license of the PHP edition does not cover it.

A shop on Amerce PHP 1.0.13, 1.0.14 or 1.0.15 can move over with its products, customers and orders: see the
[migration guide](./migrating-from-php.md). Read
[Differences from the PHP edition](./differences-from-php.md) first.

## Where to go next

- [Requirements](./requirements.md)
- [Installation](./installation.md)
- [Set up your shop](./shop-setup.md)
- [Running on a server](./deployment.md)
- [Migration guide](./migrating-from-php.md)
