---
title: Set up your shop
description: The settings to go through after installing Martfury Rust, in order.
---

# Set up your shop

Go through this list once after the install. The shop's settings are in **Settings**, in the
**Ecommerce** section.

![The Settings page with the Ecommerce section](./images/settings.webp)

## 1. The store

**Settings › Ecommerce › General**: store name, company name, address, phone, email, and tax ID. They
are printed on invoices and used to calculate shipping. **Admin notification emails** says who
gets the emails about new orders and returns. Empty means the site's admin email addresses.

If you ship from more than one place, add the others in **Settings › Ecommerce › Store locators**.
The primary store is the one on the invoices.

## 2. Email

**Settings › Email**: choose the mailer, save, and send the test email. Until you do this, the shop
sends through the server's own `sendmail`: nothing arrives when the server has none. For a test shop choose **Log**.
The texts of the emails are on the same page, under the templates.

## 3. Currencies

**Settings › Ecommerce › Currencies**: add your currencies, choose the default one and set the
exchange rates. The rate of the default currency must be 1.

- Prices are stored in the default currency. Choose it **before** you add products or take orders.
- The rates can come from an exchange rate service: **API Layer** or **Open Exchange Rates**. You need
  an API key from that service. When the service does not answer, the shop uses the last saved rate.
- Amounts are rounded to the number of decimals of the default currency. A currency with none, such as VND,
  gives whole amounts.
- **Enable auto-detect visitor currency** picks the currency from the language of the visitor's browser: a
  browser set to English (United Kingdom) gets GBP, if your shop has it. A currency the visitor chooses comes
  first, and a language without a matching currency gets the default one. The language does not always name
  the visitor's country, and with this setting on the shop does not cache its pages.

## 4. Countries and addresses

**Settings › Ecommerce › Checkout**:

- **Available countries**: where you sell to.
- **Default country at the checkout page**.
- **Enable zipcode**, when you need postal codes. Shipping by zip code and Shippo need it.
- **Load countries, states, cities from plugin location**: the customer picks the state and city
  from a list. Shipping by location and Shippo need it. Set it once: after a change, the
  addresses already saved have to be entered again.

With that last setting on, load the lists first: activate the **Location** plugin, then go to **Tools ›
Export/Import Data** and open **Locations** in the import part. You can upload a file or import the available data of a country.

## 5. Taxes

Create your taxes in **Ecommerce › Taxes**. A tax has a base rate and can have rules with another
rate for a country, a state or a city. Mark one tax as the default: it is used for products
without a tax of their own.

**Settings › Ecommerce › Tax** switches tax on and off and says how it is shown: added to the
displayed prices, listed at checkout, or applied to the shipping fee.

Selling in the European Union? This command adds the VAT rates of the member states. Check them
against your own obligations before you use them:

```bash
./martfury-rust cms:ecommerce:seed-eu-vat
```

## 6. Shipping and payments

- [Shipping](./shipping.md): the regions you ship to and what it costs.
- [Payments](./payments.md): how customers pay.

Place a test order with each payment method before you open the shop.

## 7. How customers buy

**Settings › Ecommerce**:

| Page | What you decide there |
|---|---|
| Checkout | Guest checkout, required and hidden fields, minimum order amount, billing address, terms checkbox |
| Shopping | Cart, wishlist, compare, order tracking, the "Buy now" button, payment proof uploads |
| Customers | Registration, email verification, sign-in by email or phone, account deletion |
| Products | Stock display, automatic SKU, variation images, related products, specifications |
| Product Search | What the search looks at, and the filters of the product list |
| Product Reviews | Who may review, pictures, approval |
| Digital Products | Files, license codes, guest checkout for digital products, automatic completion |
| Return | Whether and how long customers can ask for a return ([Orders](./orders.md#returns)) |
| Standard & Format | Order number format, weight and size units |
| Tracking | Facebook Pixel, Google Tag Manager events, Google Ads |

With the cart switched off in **Shopping**, the shop is a catalogue: customers see products but
cannot order.

## 8. Before you open

- [ ] The [scheduler and the queue worker](./deployment.md) run
- [ ] `APP_ENV=production` in `.env`
- [ ] The gateways use live keys and their webhooks are set
- [ ] The demo customers, reviews and stores of the sample shop are deleted
- [ ] The terms and privacy pages hold your own text
- [ ] A test order works, and its email arrives
- [ ] A [backup](./backup.md) runs every night
