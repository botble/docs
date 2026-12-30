---
title: Sample shops and demo mode
description: Load a sample shop and run a public demo of Martfury Rust.
---

# Sample shops and demo mode

## The sample shops

Each [preset](./presets.md) is a sample shop of its own: pages, products, categories, brands,
customers, orders, reviews, menus, sliders, widgets and pictures, in six languages (English,
Arabic, Vietnamese, French, Indonesian, Turkish). Most pictures are placeholders in the right sizes. Replace
them with your own.

The browser installer adds the one you picked unless you untick "Install the sample site". From the
console:

```bash
./martfury-rust migrate --force
./martfury-rust cms:theme:preset-sample martfury technology --force
```

The last word is the id of the preset: [the list](./presets.md#the-presets).

::: danger It replaces everything
`cms:theme:preset-sample` replaces **the whole database** with the sample: products, orders,
customers, pages, settings and users. Never run it on a shop with real data. Without `--force` it
asks first, and only runs on a database whose name starts with `martfury_rust`.
:::

After the command, sign in as `admin`. The sample's passwords are known to everybody, so set your
own at once:

```bash
./martfury-rust user:password admin
```

The sample customers and vendors have known passwords too (the browser installer gives them random ones).
Delete them before the shop is public.

The sample needs `database/sample/` and `database/seeders/` of the release next to the program.

## Demo mode

For a public demo that anyone can sign in to:

```ini
CMS_DEMO_MODE_ENABLED=true
CMS_DEMO_ACCOUNT_USERNAME=your-demo-user
CMS_DEMO_ACCOUNT_PASSWORD=your-demo-password
```

In demo mode:

- the sign-in form is filled in with the demo account,
- plugins and themes cannot be switched or removed,
- the System Updater is off,
- importing files, and settings that could break or take over the site (license, custom code, system tools) are
  refused, as in the PHP edition's demo mode.

Content can still be edited, so reset the demo on a schedule: make a backup of the clean site
once, and restore it from root's crontab.

```bash
./martfury-rust cms:backup:create clean
```

```bash
# /etc/crontab: every two hours
5 */2 * * * root cd /var/www/example.com && sudo -u www-data ./martfury-rust cms:backup:restore --quiet && sudo -u www-data ./martfury-rust cache:clear --quiet
```

`cms:backup:restore` without `--backup` restores the newest backup, so keep only the clean one.
