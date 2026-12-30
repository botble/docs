---
title: Marketplace
description: Let other people sell in your shop, with stores, commissions, plans and payouts.
---

# Marketplace

The Marketplace plugin lets other people, the **vendors**, sell in your shop.

When a cart holds products of several stores, the checkout makes **one order per store** and the
customer pays them together. Your commission stays with you, the rest goes to the vendor's balance,
and the vendor asks for a withdrawal.

## What it does

| Part | Where |
|---|---|
| Vendor registration, on the sign-up page or from a customer's account | Shop |
| Checking and approving new vendors, with their documents | **Marketplace › Unverified vendors** |
| Stores: create, edit, verify, block | **Marketplace › Stores** |
| Vendors | **Marketplace › Vendors** |
| Store pages and the list of stores (`/stores`), messages to a store | Shop |
| Messages between customers and vendors | **Marketplace › Messages** |
| Approving vendors' products | The product's page |
| Withdrawal requests, paid by hand or with one of the payout plugins below | **Marketplace › Withdrawals** |
| Subscription plans and the vendors who have one | **Marketplace › Subscription plans**, **Vendor subscriptions** |
| Reports | **Marketplace › Reports** |

To show stores on a page, add the block **Marketplace Stores** ([Theme](./themes.md#blocks)). The link "Sell On Martfury" in
the header leads people to the registration. Change its text or hide it in **Appearance › Theme Options › General**.

The vendor's own panel is at `/vendor/dashboard`. A vendor runs the orders, shipments and returns
of their store, manages products with their variations and specifications, exports and imports
them, makes coupons for their store, buys labels with [Shippo](./shipping.md), answers messages,
sees reviews, revenues and statements, asks for a withdrawal, and changes the store's data, tax and
payout details.

![The dashboard of a vendor](./images/vendor-dashboard.webp)

## Payouts

Without a plugin, a withdrawal is a request: you pay the vendor yourself and set it to completed.

| Plugin | What it does |
|---|---|
| PayPal Payout | A button on the withdrawal sends the money to the vendor's PayPal account. PayPal must have switched on Payouts for your account |
| Stripe Connect | The vendor connects a Stripe account in **Settings › Payout**. A withdrawal to it is sent when it is made |

Both use the keys of the [PayPal and Stripe](./payments.md) payment methods. Try them with test
keys first.

## Subscription plans

**Marketplace mode** in the settings decides what you earn from:

| Mode | Vendors pay |
|---|---|
| Commission based | A share of each sale |
| Subscription based | A plan. Without one they cannot manage products |
| Subscription + commission | A plan, and a share of each sale |

A plan limits the number of products and says whether its vendors have coupons, digital products
and the product import. When a plan ends, the products of the store are hidden, and come back with
the next plan. Renewals, warnings and ends are done every night by the
[scheduled tasks](./cronjob.md).

Vendors pay a plan from their balance, with Stripe, PayPal, Paystack or Razorpay, by bank transfer or
in cash. You approve a transfer or cash in **Marketplace › Vendor subscriptions**; an online payment
starts the plan by itself. **Mollie and SSLCommerz cannot be used for a plan.**

## Settings

**Settings › Ecommerce › Marketplace**. The ones you are likely to look at:

![The marketplace settings](./images/marketplace-settings.webp)

| Setting | Meaning |
|---|---|
| Enable vendor registration | Whether people can register as a vendor |
| Vendor verification | You approve a vendor before they can sell |
| Requires vendor documentations verification | Vendors upload their documents when they apply |
| Enable product approval | You approve each product before it is shown |
| Limit to One Vendor per Order | A cart holds products of one store only |
| Hide store phone number, email, address | What visitors do not see on the store page |
| Max upload filesize, max number of images | Limits for the vendors' uploads |
| Minimum withdrawal amount, fee withdrawal | Rules for withdrawal requests |
| Default commission fee, commission per category | Your share of a sale |

Vendors can upload pictures as JPG, PNG or WebP only.

The [REST API](./api.md) lists the stores, sends them messages and registers vendors.
