---
title: Botble Rust CMS
description: Botble CMS rebuilt in Rust - the same admin panel, database and URLs, shipped as one program.
---

# Botble Rust CMS

## Introduction

Botble Rust CMS is Botble CMS rebuilt in Rust on [Laravel for Rust](https://laravel.com/rust/docs).
It keeps what you know from the PHP edition:

- the same admin panel, menus and admin URLs,
- the same database tables and columns,
- the same public URLs, shortcodes, widgets and the Ripple theme,
- the plugins that ship with Botble CMS (blog, gallery, contact, languages, members, comments,
  backup and the rest: see [Plugins](./plugins.md)).

What changes is underneath. The whole CMS is **one program** (`botble-rust`). There is no PHP,
no Composer and no web server module to configure: you start the program and put nginx in front
of it.

By: [Botble Technologies](https://botble.com)

Email: [contact@botble.com](mailto:contact@botble.com)

## Demo

Homepage: https://rust.botble.com

Admin area: https://rust.botble.com/admin

Username: `admin`

Password: `12345678`

The demo resets every two hours.

## Is it for you?

| | Botble CMS (PHP) | Botble Rust CMS |
|---|---|---|
| Hosting | Shared hosting or VPS | **VPS only** |
| Runtime | PHP 8.3+, a web server | One program behind nginx |
| Database | See [Database Support](/cms/database-support) | MySQL 8.0.19+ or MariaDB 10.6+ |
| Plugins and themes | Uploaded or installed from the marketplace | Compiled into the program |
| Extending | Hooks (`add_filter`, `add_action`), PHP packages | Rust code, then a rebuild (source code included) |
| Themes | Any Botble theme | Ripple |

Choose the Rust edition when you run your own server and want a small, fast, self-contained
CMS. Stay on the PHP edition when you need shared hosting, a theme other than Ripple, ecommerce
or third-party plugins. For an online shop in Rust there are two products of their own:
[Amerce Rust](/amerce-rust/) and [Martfury Rust](/martfury-rust/).

Botble Rust CMS is a separate product with its own license. A license of the PHP edition does not cover it.

A site updated to the latest Botble CMS can move over with its content: see the
[migration guide](./migrating-from-php.md). Read
[Differences from the PHP edition](./differences-from-php.md) first.

## Where to go next

- [Requirements](./requirements.md)
- [Installation](./installation.md)
- [Running on a server](./deployment.md)
- [Migration guide](./migrating-from-php.md)
