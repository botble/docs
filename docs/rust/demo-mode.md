---
title: Sample content and demo mode
description: Seed the sample site and run a public demo of Botble Rust CMS.
---

# Sample content and demo mode

## Sample content

The sample site is the Ripple demo of Botble CMS: pages, 20 blog posts, categories and tags,
galleries, menus, widgets, theme options, members, comments, and the site in six languages
(English, Arabic, Vietnamese, French, Indonesian, Turkish).

The browser installer adds it unless you untick "Install the sample site". From the console:

```bash
./botble-rust migrate --force
./botble-rust db:seed sample_content --force
```

It switches every plugin on, and creates the account `admin` / `12345678` only when no user has
that username.

::: danger
Change that password before the site is public.
:::

The images come from `database/seeders/files/` in the release: keep that folder next to the
program when you seed.

## Demo mode

For a public demo that anyone can sign in to:

```ini
CMS_DEMO_MODE_ENABLED=true
CMS_DEMO_ACCOUNT_USERNAME=admin
CMS_DEMO_ACCOUNT_PASSWORD=12345678
```

In demo mode:

- the sign-in form is filled in with the demo account,
- plugins and themes cannot be switched or removed,
- the System Updater is off,
- settings that could break or take over the site (license, custom code, system tools) are
  refused, as in Botble PHP's demo mode.

Content can still be edited, so reset the demo on a schedule: make a backup of the clean site
once, and restore it from root's crontab.

```bash
./botble-rust cms:backup:create clean
```

```bash
# /etc/crontab: every two hours
5 */2 * * * root cd /var/www/example.com && sudo -u www-data ./botble-rust cms:backup:restore --quiet && sudo -u www-data ./botble-rust cache:clear --quiet
```

`cms:backup:restore` without `--backup` restores the newest backup, so keep only the clean one.
