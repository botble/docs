---
title: Shipping
description: Shipping regions and rules in Shofy Rust, and live rates and labels from Shippo.
---

# Shipping

## Regions and rules

**Settings › Ecommerce › Shipping** holds your shipping fees. They are made of **regions** (a country, or
all countries) and **rules** in each region (a name, a condition and a fee).

![Shipping rules for all countries, with the Shippo block below them](./images/shipping-rules.webp)

1. Choose **Select country** and add a region. "All" covers every country without a region of its own.
2. In the region, choose **Add shipping rule**. Give it the name the customer sees, such as "Standard
   delivery", choose the type and enter the fee.

| Rule type | When the customer is offered it |
|---|---|
| Based on order's total amount | The total is between "from" and "to". An empty "to" means no upper limit. |
| Based on order's total weight | The weight of the parcel is between "from" and "to". |
| Based on zipcode | The customer's zip code is in one of the ranges you entered. |
| Based on zipcode and weight | Both of the above. |
| Based on location | Always, in this region. The price can differ by state and city. |

- The zip code types need **Enable zipcode**, and the location type needs **Load countries, states, cities
  from plugin location**. Both are in **Settings › Ecommerce › Checkout**
  ([Set up your shop](./shop-setup.md#_4-countries-and-addresses)).
- The zip code and location types need a region with one country. They are not available for "All".
- If no rule of the customer's country fits, the rules of "All" are tried.
- A rule can have **items**: other prices for a state, a city or a range of zip codes. The item's
  adjustment is added to the rule's fee. A negative number makes it cheaper, but never less than zero.

**Example, free shipping from 100:** make a rule based on the order's total amount from 0 to 99.99
with your fee, and one from 100, with an empty "to", with the fee 0.

### Many zip codes or cities at once

Import the items from a file. Open `/admin/ecommerce/shipping-rule-items` and press **Import**. Download the template
there, fill it in and upload it as `.csv` or `.xlsx`. The whole file is checked first. If one row is wrong,
nothing is written.

### The other settings on the page

- **Hide other shipping options if it has free shipping in the list**.
- **Disable shipping options**: the customer cannot choose a shipping option at checkout.
- **Sort shipping options direction**: cheapest or most expensive first.
- **Volumetric weight divisor**: charges big, light parcels by their size. 0 switches it off.

## Send a parcel

Create the shipment on the order's page, then follow it in **Ecommerce › Shipments**. Set the
status there, add the carrier, the tracking ID and the tracking link, and print the
[shipping label](./invoices.md#shipping-labels). The customer gets an email when the parcel is on its way and
when it is delivered.

## Shippo {#shippo}

[Shippo](https://goshippo.com) gives the customer live rates of carriers at checkout, and lets you
buy the label from the order.

### Prepare the shop

1. Activate the **Location** plugin and import the countries, states and cities.
2. In **Settings › Ecommerce › Checkout**, switch on **Load countries, states, cities from plugin location**
   and **Enable zipcode**.
3. Enter the full address of your store, with its zip code, in **Settings › Ecommerce › General**.
4. Give your products a weight and a size.

### Connect it

1. Activate the **Shippo** plugin.
2. Open **Settings › Ecommerce › Shipping**. The Shippo block is below your regions.
3. Enter the **Test API Token** and the **Live API Token** from your Shippo account.
4. Leave **Test mode** on until your tests are done. Switch on **Activate** and save. With
   **Check validate token?** the shop asks Shippo whether the token works.

Live tokens are refused while `APP_ENV` is not `production`, as for the
[payment gateways](./payments.md).

### Buy a label

Open the order, look at the Shippo shipment and create the transaction. This buys the label. Shippo
keeps a rate for 24 hours. For an older order, ask for the rate again first.

A shipment buys one label. Once it has a label or a tracking number, its rate cannot be changed and no second label
is bought.

### Updates of the tracking

The Shippo block shows the address of the webhook. Copy it whole into your Shippo account: the secret at its end is made
for your shop. The status of the shipment then follows the parcel.

::: tip Set up before 1.0.1?
The address then held your API token. It keeps working for now, but a later version will refuse it: replace it in your
Shippo account with the address the block shows today.
:::

::: warning The REST API must be on
Shippo's webhook goes through the shop's REST API. In **Settings › API**, switch the API on and leave the
**API Key** empty. With the API off, or with a key set, the updates are refused.
:::

### Limits

- Shippo is not offered with cash on delivery.
- `./shofy-rust cms:shippo:init` is for a test shop only. It writes sample addresses in the United States over
  your store's address.
