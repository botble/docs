---
title: Release Notes
description: What changed in each Shofy Rust release.
---

# Release Notes

Each release is listed here with its date and its changes, the newest first.

The version your shop runs is at the bottom of every admin page. To install a newer one, see
[Updating](./updating.md).

## 1.0.2 (January 2027)

**After the update**

- Digital products on Amazon S3, DigitalOcean Spaces or Wasabi: run `./shofy-rust cms:ecommerce:private-digital-files`
  once more. It now covers files that were taken off their product, and names files that are still open to everybody
  ([Media](./configuration.md#media)).

**Changes**

- The installer goes on by itself after the program has restarted, and a second click no longer interrupts it
- A new Amazon S3 bucket, where ACLs are disabled, takes pictures and other public files
- The Amazon S3 driver works with a Backblaze B2 bucket again
- **Test connection** and **Save & connect** also check that visitors can open the files
- When a file of a digital product cannot be stored, the form says so and nothing is saved
- Security improvements

## 1.0.1 (January 2027)

**After the update**

- Shippo: replace the webhook address in your Shippo account with the one the shop shows now
  ([Updates of the tracking](./shipping.md#updates-of-the-tracking)). The old address still works in this release.
- Digital products on Amazon S3, DigitalOcean Spaces or Wasabi: run `./shofy-rust cms:ecommerce:private-digital-files`
  once, so that the files uploaded before are private too ([Media](./configuration.md#media)).

**Changes**

- The installer asks before it takes a database that already holds tables, and an installation that stopped can go on
- New files of digital products are private on Amazon S3, DigitalOcean Spaces and Wasabi
- Backups save and restore views and triggers more completely
- One click on Add to Cart in the cross-sale section adds the product once, and Buy now keeps its checkout on a slow
  connection
- An order with nothing to pay sends its emails, and two emails show their icon again
- A refund made in the shop and one made at the gateway at the same time are both counted
- A Shippo label that could not be made is reported as an error, and a label is never bought twice
- Vendors whose Stripe payout details were emptied can withdraw again
- Faster export of many orders
- Security improvements

## 1.0.0 (1 January 2027)

The first release. It follows Shofy (PHP) 1.4.14.

- The shop, its admin panel and the vendor panel, with the same database tables and URLs as Shofy (PHP)
- Five designs in one theme, each with a sample shop: Electronics, Beauty, Fashion, Grocery and Jewelry
- 33 plugins, among them the multi-vendor marketplace and six payment gateways
- REST API for the shop, with push notifications
- One-way import of a Shofy (PHP) shop on version 1.4.14 to 1.4.17
- Programs for Linux x86_64, Linux ARM64 and macOS on Apple Silicon, and the full source code

Read [Differences from PHP Shofy](./differences-from-php.md) before you move a shop.
