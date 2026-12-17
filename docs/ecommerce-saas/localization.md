---
title: Localization
description: How the tenancy package's strings are organized, how many locales it ships, and how to override a translation without editing the package.
---

# Localization

Every string the tenancy package shows — to store owners, to shoppers on the marketing
site, and to platform operators — resolves through
`trans('packages/tenancy::file.key')`, under the `packages/tenancy::` namespace.

## One file per surface

The English source lives at `platform/packages/tenancy/resources/lang/en/`, one file
per surface:

| File | Surface |
|---|---|
| `api.php` | Control-plane API responses |
| `apps.php` | The store owner's Apps screen |
| `billing.php` | The store owner's Billing screen |
| `domains.php` | The store owner's Domains screen |
| `emails.php` | Lifecycle emails (store ready, trial ending, payment failed, …) |
| `marketing.php` | The marketing site, signup flow and parked page |
| `operator.php` | The operator console |
| `tenancy.php` | Shared/general tenancy strings |
| `themes.php` | The store owner's Themes screen |

Every other locale under `resources/lang/` mirrors these same file and key names.

## Locale coverage

The package ships the same 43 locales as the ecommerce plugin, English source included
— 43 locale directories in total under `resources/lang/`. A store's admin language
switch follows the same locale Botble already uses for the rest of the admin, so
switching it also switches every tenancy screen (Apps, Billing, Domains, Themes) to
match.

## Languages of new stores

From version 1.0.5, `TENANCY_STORE_LANGUAGES` in `.env` sets the languages every new store opens with. The
first one is the default:

```ini
TENANCY_STORE_LANGUAGES=vi,en,zh
```

With this value a new store opens in Vietnamese. English and Chinese are in its language
switcher, and the other languages of the demo content are removed. Stores that already
exist are not changed.

- Demo products, pages, menus and theme texts move to the new default language where the
  preset has a translation (Arabic, French, Indonesian, Turkish and Vietnamese). Anything
  without one stays in English.
- The preset has no text in other languages, Chinese for example. The storefront's own
  buttons and labels are translated, but demo products and pages show the default language
  until the store owner translates them.
- Demo addresses stay in English (`/products/lyocell-wrap-top`), because the demo menus
  and pages link to them.
- Each language needs a `lang/{code}` directory on the server. English, Vietnamese and
  Chinese are included. `php artisan tenancy:preflight` lists any that are missing.

A store's admin starts in the language its owner signed up in. Stores created from the
console, the command line or the API start in the first language of this list or, when it
is empty, in the marketing site's default language.

## Currency by language

From version 1.0.5, prices can follow the language, in two places.

**Plan prices.** Under **Billing → Plans**, each plan has a *Prices by language* section once
two or more languages are enabled. See [Prices by language](./usage-plans.md#prices-by-language).

**Storefronts.** `TENANCY_LANGUAGE_CURRENCIES` in `.env` sets the currency a storefront
switches to with each language:

```ini
TENANCY_LANGUAGE_CURRENCIES=vi:VND,en:USD,zh:CNY
```

- Product prices are converted with the store's own exchange rates. The store owner keeps
  the rates up to date under **Settings → Ecommerce → Currencies**.
- It works in stores that have the currency. New stores open with USD, EUR, VND and NGN,
  plus CNY when it is listed here. An existing store needs the currency added first.
- A shopper can still pick another currency. It stays until they switch language again.
- The currency does not change during checkout.

## Overriding a translation

To adjust a translation without editing the package directly, place the same file
under:

```text
lang/vendor/packages/tenancy/{locale}/{file}.php
```

For example, to change a string in the operator console for Spanish, create
`lang/vendor/packages/tenancy/es/operator.php` with just the keys you want to override
— Laravel's vendor-override lookup falls back to the package's own file for any key
you don't redefine.

::: tip Adding a new key
When a new key is added to `en/`, the missing translations across every other locale
are filled by a translate script that only fills gaps — it never overwrites an existing
translation.
:::

## Related

- [Botble CMS localization](/cms/localization) — the underlying translation system this package builds on
