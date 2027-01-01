---
title: Shofy Rust
description: Shofy, the online shop, rebuilt in Rust - the same admin panel, database and URLs, shipped as one program.
---

# Shofy Rust

## Introduction

Shofy Rust is the online shop Shofy, rebuilt in Rust on [Laravel for Rust](https://laravel.com/rust/docs).
It keeps what you know from the PHP edition:

- the same admin panel, menus and admin URLs,
- the same database tables and columns,
- the same shop URLs and the same design, with its five looks: Electronics, Beauty, Fashion,
  Grocery and Jewelry ([Presets](./presets.md)).

What changes is underneath. The whole shop is **one program** (`shofy-rust`). There is no PHP and
no Composer: you start the program and put nginx in front of it.

By: [Botble Technologies](https://botble.com)

Email: [contact@botble.com](mailto:contact@botble.com)

## Try it first

Each look has a demo of its own. Everything you change there is put back every two hours.

| Look | Demo |
|---|---|
| Electronics | [shofy-rust.botble.com](https://shofy-rust.botble.com) |
| Beauty | [shofy-rust-beauty.botble.com](https://shofy-rust-beauty.botble.com) |
| Fashion | [shofy-rust-fashion.botble.com](https://shofy-rust-fashion.botble.com) |
| Grocery | [shofy-rust-grocery.botble.com](https://shofy-rust-grocery.botble.com) |
| Jewelry | [shofy-rust-jewelry.botble.com](https://shofy-rust-jewelry.botble.com) |

The admin panel of a demo is at `/admin`, with the sign-in already filled in.

## What you can do with it

- **Sell** products with variations, options, digital files, license codes, flash sales, discounts and labels.
- **Take payments** by cash on delivery, bank transfer, Stripe, PayPal, Mollie, Paystack, Razorpay
  and SSLCommerz ([Payments](./payments.md)).
- **Ship** with your own rules or with live rates from Shippo ([Shipping](./shipping.md)).
- **Handle orders**, returns, refunds, invoices and shipping labels ([Orders](./orders.md),
  [Invoices and labels](./invoices.md)).
- **Move data** in and out with CSV and Excel files ([Import and export](./import-export.md)).
- **Open the shop to vendors** with their own stores, orders and payouts ([Marketplace](./marketplace.md)).
- **Connect a mobile app** through the [REST API](./api.md).

## Is it for you?

| | Shofy (PHP) | Shofy Rust |
|---|---|---|
| Hosting | Shared hosting or VPS | **VPS or dedicated server only** |
| Runtime | PHP and a web server | One program behind nginx |
| Database | MySQL or MariaDB | MySQL 8.0.19+ or MariaDB 10.6+ |
| Plugins and themes | Uploaded or installed from the marketplace | Compiled into the program |
| Extending | PHP plugins and hooks | Rust code, then a rebuild (source code included) |

Choose the Rust edition when you run your own server. Stay on the PHP edition when you need
shared hosting, a PHP plugin that is not [included here](./plugins.md#included-plugins), or another
theme.

Shofy Rust is a separate product with its own license. A license of the PHP edition does not cover it.

A shop on Shofy PHP 1.4.14 to 1.4.17 can move over with its products, customers and orders: see the
[migration guide](./migrating-from-php.md). Read
[Differences from the PHP edition](./differences-from-php.md) first.

## Where to go next

- [Requirements](./requirements.md)
- [Installation](./installation.md)
- [Set up your shop](./shop-setup.md)
- [Running on a server](./deployment.md)
- [Migration guide](./migrating-from-php.md)
