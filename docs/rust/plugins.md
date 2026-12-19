---
title: Plugins
description: How plugins work in Botble Rust CMS - activate, deactivate and remove.
---

# Plugins

## How plugins work

In Botble PHP a plugin is a folder of PHP files you upload. In Botble Rust CMS every plugin is
**compiled into the program**. There is nothing to upload and no marketplace: a release comes
with all of its plugins, and you switch them on and off.

What stays the same: **Plugins** in the admin panel lists them with the same cards, and a plugin
that is off adds nothing to the site. Its menu items, settings pages, shortcodes, widgets and
routes disappear (its URLs answer 404) and its data stays in the database.

A release cannot load a plugin at run time: a new plugin is Rust code added to the program's
source, followed by a rebuild. Botble PHP plugins (PHP code) cannot be installed.

## Included plugins

| Plugin | Id |
|---|---|
| Blog | `blog` |
| Contact | `contact` |
| Gallery | `gallery` |
| Static Block | `block` |
| Testimonial | `testimonial` |
| FAQ | `faq` |
| Simple Slider | `simple-slider` |
| Newsletter | `newsletter` |
| Language | `language` |
| Language Advanced (needs Language) | `language-advanced` |
| Translation | `translation` |
| Member | `member` |
| Social Login | `social-login` |
| FOB Comment | `fob-comment` |
| Custom Fields | `custom-field` |
| Location | `location` |
| Captcha | `captcha` |
| Cookie Consent | `cookie-consent` |
| Analytics | `analytics` |
| RSS Feed | `rss-feed` |
| Backup | `backup` |
| Note | `note` |
| Audit Log | `audit-log` |
| Request Log | `request-log` |

## Activate and deactivate

**In the admin:** **Plugins**, then **Activate** or **Deactivate** on the plugin's card. No
rebuild and no restart are needed.

**From the console:**

```bash
./botble-rust plugin:list
./botble-rust plugin:activate gallery
./botble-rust plugin:deactivate gallery
./botble-rust plugin:activate:all
```

Rules:

- A plugin that another active plugin needs cannot be switched off. Language cannot be
  deactivated while Language Advanced is on.
- A plugin that needs another one is refused until that one is active: activate Language
  before Language Advanced.
- A plugin whose tables are missing cannot be activated: run `./botble-rust migrate --force`
  first. This happens after an update that adds a plugin, or after its data was removed.
- Deactivating a plugin the active theme uses (Ripple uses Blog, Contact, Gallery and Language)
  hides what the theme renders from it until it is activated again.

## Remove

**Remove** deletes a plugin's **data**: its tables, settings, slugs, menu items and permission
flags. The plugin itself stays in the program and shows up again as a fresh, deactivated plugin.

::: danger
Removing a plugin's data cannot be undone. [Back up](./backup.md) the database first.
:::

**In the admin:** the **Remove** button on the plugin's card. An active plugin is switched off
first.

**From the console**, the plugin must be deactivated first, and without `--force` the command
only lists what it would delete:

```bash
./botble-rust plugin:deactivate gallery
./botble-rust plugin:remove gallery            # dry run
./botble-rust plugin:remove gallery --force
```

To use the plugin again:

```bash
./botble-rust migrate --force        # creates its tables again
./botble-rust plugin:activate gallery
```

## Demo mode

With `CMS_DEMO_MODE_ENABLED=true` plugins cannot be switched or removed from the admin panel.
