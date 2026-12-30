---
title: Differences from PHP Martfury
description: What a shop owner notices when moving from PHP Martfury to Martfury Rust.
---

# Differences from PHP Martfury

Martfury Rust follows PHP Martfury 1.41.14: the same admin panel, the same shop pages, the same database. This page
lists what you may notice after a move. Some points about money and orders are the same in PHP Martfury 1.41.14. They are
here because your shop may have run an older version before.

## Not there

| | |
|---|---|
| Payment of a vendor's plan with Mollie or SSLCommerz | Not offered: vendors pay with Stripe, PayPal, Paystack, Razorpay, their balance, by bank transfer or in cash: [Marketplace](./marketplace.md) |
| Other plugins and themes | The plugins that come with PHP Martfury are all [included](./plugins.md). Other PHP plugins and themes cannot be installed |
| Uploading plugins and themes in the admin | They are compiled into the program |
| Changing templates on the server | It needs a [rebuild](./building-from-source.md). Invoice, label and email templates can be edited in the admin |
| Shared hosting | You need a VPS |
| Mobile apps for PHP Martfury | They have not been tried with the Rust edition. Test yours before you move a shop |

## The look and the blocks

- The 12 sample shops are the same, and so are the headers, footers, homepage styles and blocks.
- The newsletter popup waits 10 seconds when its delay is empty. The PHP edition opens it at once.
- Flash sale and Deal hot blocks show nothing when the sale is over or a draft. A collection that is a draft shows no products.
- The recently viewed block disappears when there is nothing to show.
- The link of the promotion strip in the header keeps the visitor's language.
- Links that a browser would run as a script are taken out.
- The "Download apps" block sends its email at most three times in ten minutes to one address.
- A newly chosen Google font shows after the server has downloaded it. The first visitors see a similar font.

## The shop pages

- Pages are the same for every visitor. The browser then adds the counts of the cart and the wishlist
  and the name of the signed-in customer.
- The products a guest viewed recently are remembered in their browser, not on the server.
- If you change the address of a shop page, the menu links follow it.
- Products with the same position and the same date can be listed in another order.
- Product videos: MP4, WebM, Ogg and MOV files, YouTube, Vimeo, TikTok and X, and pages of the hosts the site
  may embed (`CMS_IFRAME_ALLOWED_URLS`). Other addresses are not embedded.
- A product that is already in the wishlist or the compare list is marked, and a click takes it out again.
- Category links in the menu and the footer work on every page.
- The total in the small cart is the total of the cart page.
- A wishlist that somebody shared has no links to remove products.

## Prices, taxes and discounts

- Amounts are rounded to the decimals of the default currency. A shop in VND gets whole amounts.
- A tax with rules for a country or state is charged on the order as the checkout showed it.
- "Buy 2 or more" promotions count together with other promotions. If you use them, look at the total of a test order.
- When the exchange rate service does not answer, the last saved rate is used.

## Payments and refunds

- Live keys work only with `APP_ENV=production` ([Payments](./payments.md)).
- Refunds of Stripe, Razorpay, Paystack and Mollie go back in the **currency the customer paid in**, at the rate
  of the payment. You enter the amount in the shop's default currency.
- **SSLCommerz refunds** work in the shop only when both the shop's default currency and the payment are in
  BDT. Make other refunds in the merchant panel.
- A gateway payment is recorded once, also when the customer's return and the gateway's webhook
  arrive at the same time.
- Payment logs hide keys and card data.

## Orders

- The order [webhooks](./orders.md#webhooks) are sent by the queue worker and only to public
  addresses.
- Sending the reminder of an unfinished order needs the permission to edit orders. Check the roles of your
  staff.
- The confirmation link in a new customer's email signs them in once. The second time it does not.

## Import and export

- `.xls` and `.ods` files are refused. Use `.xlsx` or `.csv`.
- Exported cells that a spreadsheet would run as a formula start with a `'`.

## Invoices

- The PDF is made by the program itself. The setting "Invoice processing library" is gone.
- Your own invoice and label templates keep their syntax. Look at the preview once after the
  move: page breaks and font sizes can differ a little.

## After an import from PHP

- Open carts are empty.
- Translations you edited in the admin of the PHP shop have to be entered again.
- The license has to be activated again.

See the [migration guide](./migrating-from-php.md).

## For the person who runs the server

- One program instead of PHP files. No PHP, no Composer, no `php artisan`:
  [Command reference](./commands.md).
- The web program, the scheduler and the queue worker have to run all the time:
  [Running on a server](./deployment.md).
- Times are stored in UTC.
- After a change of `.env` the program has to be restarted.
