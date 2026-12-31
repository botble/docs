---
title: Payments
description: Set up cash on delivery, bank transfer, Stripe, PayPal, Mollie, Paystack, Razorpay and SSLCommerz in Martfury Rust.
---

# Payments

Everything is in **Payments › Payment methods**. The payments themselves are in **Payments ›
Transactions**, and what the shop and the gateways said to each other is in **Payments › Payment
Logs**.

## Before you take real money

::: danger `APP_ENV` must be `production`
The shop refuses live keys and live mode while `APP_ENV` in `.env` is anything else, or while
`PAYMENT_SANDBOX_ONLY=true` ([Configuration](./configuration.md#payments)). Set
`APP_ENV=production` and restart the program.
:::

You also need:

- the shop on a public `https://` address with a valid certificate,
- the gateway's plugin activated in **Plugins** (Payment first, then the gateway),
- the gateway's **webhook**: see [What needs the webhook](#what-needs-the-webhook).

Test with the gateway's test keys first. Then place one small real order.

## Settings every method has

| Field | What it does |
|---|---|
| Method name, description, logo | What the customer sees at checkout |
| Processing fee | An extra charge for this method: a fixed amount or a percentage, with an additional fixed amount if you like. Enter 0 for none |
| Available countries | Where the method is offered |

Drag the methods to change their order at checkout. The star marks the default one; it must be
active. **Activate**, **Deactivate** and **Update** are on each method's card.

## Cash on delivery and bank transfer

They come with the Payment plugin and need no account. Write your instructions or bank details in the
payment guide: customers see it when they pay and after the order.

When the money has arrived, open the order and choose **Confirm payment**.

To let customers send a picture of their transfer, switch on **Enable payment proof upload** in
**Settings › Ecommerce › Shopping** and choose the methods it is for.

## The webhook addresses

Replace `https://example.com` with your shop's address. The cards of
Stripe, PayPal, Paystack and Razorpay show the address too.

| Gateway | Webhook address |
|---|---|
| Stripe | `https://example.com/payment/stripe/webhook` |
| PayPal | `https://example.com/payment/paypal/webhook` |
| Mollie | Nothing to enter: the shop sends the address with each payment |
| Paystack | `https://example.com/paystack/webhook` |
| Razorpay | `https://example.com/payment/razorpay/webhook` |
| SSLCommerz | `https://example.com/sslcommerz/payment/ipn` |

### What needs the webhook

A customer who pays and comes back to the shop has a paid order, webhook or not, except where the table says otherwise.
The rest arrives only by webhook:

| Without the webhook of | This does not reach the shop |
|---|---|
| Every gateway | A payment whose customer closed the browser before coming back, unless they open the same checkout again. The order stays in **Incomplete orders** |
| Stripe | The result of a bank debit or another delayed method; refunds made in Stripe's dashboard |
| PayPal | A payment PayPal held for review; refunds and reversals made at PayPal |
| Mollie | **Every payment**: the return page only thanks the customer. |
| Paystack, Razorpay | Refunds made in the gateway's dashboard. For Razorpay also the payments of the warning below |

Refunds made in the SSLCommerz merchant panel are never reported to the shop.

The gateways' webhooks are handled at once. They need neither the scheduler nor the
[queue worker](./deployment.md#the-queue).

## Stripe

1. In the Stripe Dashboard, open **Developers › API keys**. Copy the public key and the secret key into
   **Stripe Public Key** and **Stripe Private Key**.
2. Choose the **Payment Type**. *API Charge*, the default, asks for the card on your checkout page.
   *Checkout* sends the customer to Stripe's page.
3. In **Developers › Webhooks**, add an endpoint with the address above and these events:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `payment_intent.succeeded`, `payment_intent.payment_failed`,
   `charge.refunded`.

   The two `async_payment` events are for the *Checkout* payment type with a method that pays later, such as a
   bank debit. The order is placed with a pending payment while the bank works on it, which can take days:
   do not ship it before the payment is completed. If the bank refuses, the payment becomes failed, and the
   order's history and a notification tell you. Without these events the shop never learns whether the bank
   paid.
4. Copy the endpoint's signing secret into **Webhook Secret**. Without it the shop refuses Stripe's messages.

![The settings of Stripe, with the webhook address of the shop on the left](./images/payments-stripe.webp)

If Stripe does not take the shop's currency, the amount is charged in USD when USD is one of the
shop's currencies. Otherwise the payment is refused.

## PayPal

1. In the PayPal Developer Dashboard, open your app under **Apps & Credentials**. Copy the **Client
   ID** and the **Client Secret**.
2. Add a webhook to the app with the address above and the events *Payment capture completed*,
   *declined*, *denied*, *refunded* and *reversed*.
3. Copy the **Webhook ID** into the field of the same name. Without it, a payment that PayPal
   holds for review is never completed on its own.
4. Switch **Live mode** on when you are ready to take real payments.

PayPal takes these currencies: AUD, BRL, CAD, CHF, CNY, CZK, DKK, EUR, GBP, HKD, HUF, ILS, JPY, MXN, MYR,
NOK, NZD, PHP, PLN, RUB, SEK, SGD, THB, TWD and USD. With another currency the amount is charged in USD when
USD is one of the shop's currencies. Otherwise the payment is refused.

## Mollie

Copy your **API Key** from the Mollie dashboard. A test key starts with `test_`, a live key with
`live_`.

Leave **Webhook Secret** empty. The shop gives Mollie the webhook address with each payment and asks Mollie for the
real status. If you fill in a secret, every message that is not signed with it is refused.

## Paystack

::: warning
We have not completed a Paystack payment with this version yet: it was tested against a stand-in, not against
Paystack's own payment page. Make a payment and a refund with your test keys before you take real orders.
:::

1. In the Paystack dashboard, open **Settings › API Keys & Webhooks**. Copy the **Public Key** and the
   **Secret Key**.
2. On the same page, set the callback URL to `https://example.com/paystack/payment/callback` and the
   webhook URL to the address above.
3. Leave **Webhook Secret** empty: the secret key is used.

Currencies: NGN, GHS, USD, ZAR and KES.

## Razorpay

1. In the Razorpay dashboard, open **Account & Settings › API Keys**. Copy the key into **Key** and the secret into
   **Secret**.
2. Choose the **Payment Type**: *Embedded Checkout* opens on your checkout page, *Standard Checkout*
   supports UPI QR codes.
3. In **Account & Settings › Webhooks**, add a webhook with the address above. Select the events for: payment
   authorized, payment captured, payment failed, order paid, refund processed.
4. Copy the webhook's secret into **Webhook Secret**.

::: warning
Razorpay needs the webhook. Without it, a customer can pay while the order stays in **Incomplete
orders**.
:::

Currencies: INR, USD, EUR, SGD and NGN. The smallest order is 1.00.

## SSLCommerz

1. Copy the **Store ID** and the **Store Password (API/Secret key)** from the SSLCommerz merchant panel.
2. Set the IPN address in the merchant panel to the address above.
3. Switch **Live mode** on when you are ready to take real payments.

The amount is sent in the currency the customer sees; the shop does not convert it. SSLCommerz decides which
currencies your store account takes. When it refuses one, the customer sees SSLCommerz's reason at checkout and
nothing is charged.

::: warning Refunds
The shop can refund an SSLCommerz payment only when the shop's default currency **and** the payment
are both in BDT. Make other refunds in the merchant panel ([Refunds](./orders.md#refunds)).
:::

## Refunds

Refunds of Stripe, PayPal, Mollie, Paystack and Razorpay go back in the currency the customer paid in, at the rate
of the payment. See [Refunds](./orders.md#refunds).

## A payment does not arrive

1. Look at **Payments › Payment Logs**: an entry shows what the gateway answered. Keys and card data
   are masked.
2. Look at the webhook's delivery list in the gateway's dashboard. An answer of 400 or 403 often
   means that the webhook secret or ID is missing or does not match. An answer of 429 means that
   too many false messages came from the same address: without
   [`TRUSTED_PROXIES`](./deployment.md), everyone behind a proxy with a public address (a CDN that
   connects straight to the program included) shares it, and real webhooks can be answered 429.
3. Check the `APP_ENV` of the shop if the message says that live keys are refused.
4. Look in **Ecommerce › Incomplete orders** for the order.
