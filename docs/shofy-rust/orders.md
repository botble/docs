---
title: Orders, returns and refunds
description: Work with orders in Shofy Rust - confirm, ship, refund, take returns, and recover abandoned carts.
---

# Orders, returns and refunds

## The order list

**Ecommerce › Orders** lists the finished orders. **Create** makes an order for a customer who
orders by phone or in person.

**Ecommerce › Incomplete orders** lists the checkouts that were started but not finished. You can send
the customer an email with a link to finish the order. If the customer paid in another way, open the
checkout and choose **Mark as completed**.

## From order to delivery

![An order with its products, amounts, payment and customer](./images/order-page.webp)

Open an order to work on it:

1. **Confirm order**: tells the customer that you accepted it. To confirm all orders
   automatically, switch on **Auto confirm order** in **Settings › Ecommerce › Shopping**.
2. **Confirm payment**: only for money you received outside the shop, such as cash or a bank
   transfer. A gateway payment is confirmed by the gateway.
3. **Shipping**: create the shipment, then change its status as the parcel moves. You can add the
   carrier, the tracking ID and the tracking link. All shipments are in **Ecommerce › Shipments**.
4. The order is **completed** when its shipment is set to **Delivered**. Orders with only digital
   products can complete on their own after payment (**Settings › Ecommerce › Digital Products**).

For cash on delivery, set the **COD status** of the shipment to completed when you have the money.
This confirms the payment.

**Cancel order** puts the products back in stock and gives the coupon use back. A cancelled order
cannot be completed again: create a new one.

Order deletion is a setting: **Enable order deletion** in **Settings › Ecommerce › Shopping**.

## Refunds {#refunds}

Open the order and choose **Refund**. The button is there once the payment is completed. Enter the amount and, if the goods came back, how many units
go back into stock.

![The refund window: units to restock, amount and reason](./images/order-refund.webp)

- **Cash on delivery and bank transfer**: the shop records the refund. You send the money yourself.
- **Stripe, PayPal, Mollie, Paystack, Razorpay**: the shop asks the gateway to send the money back.
  You enter the amount in the shop's default currency. The customer gets it in the **currency they
  paid in**, at the exchange rate of their payment.
- **SSLCommerz**: the shop can refund only when the shop's default currency **and** the payment are both
  in BDT. Make any other refund in the SSLCommerz merchant panel. The shop cannot record the
  amount of such a refund; you can only change the status of the payment on its page in
  **Payments › Transactions**.

If the gateway does not show the amount or the currency of the original payment, the refund is
refused and nothing is recorded.

A refund made in the gateway's own dashboard is recorded in the shop when the gateway's webhook is
set up ([Payments](./payments.md)).

## Returns {#returns}

A signed-in customer can ask for a return from their account when:

- **Settings › Ecommerce › Return** allows it,
- the order is **completed**, and not longer ago than **Returnable days** (30 by default),
- nothing in the order was downloaded, when digital products are on,
- no return was asked for this order before.

The request comes to **Ecommerce › Order returns**. Approve or reject it, and mark it as completed
when the goods are back.

::: warning
Completing a return puts the units back into stock. It **does not send money**. Make the
[refund](#refunds) on the order.
:::

## Pending orders {#pending-orders}

When a customer starts an online payment and never finishes it, the order holds stock.
**Settings › Ecommerce › Pending Orders** has two settings for this:

- **Hold stock and coupons for unpaid online payments (minutes)**: after this time the units and
  the coupon are free for other customers.
- **Enable auto-cancel for pending orders**, with **Cancel after (minutes)**: cancels the unpaid
  order. Cash on delivery and bank transfer orders are never cancelled this way, nor an order whose
  bank debit is still on its way. When the bank refuses the debit, the order is cancelled like any
  other unpaid one, the minutes counted from the refusal, unless its goods have
  already left or a shipping label was bought for it.

Both need the [scheduler](./cronjob.md).

## Abandoned carts {#abandoned-carts}

**Settings › Ecommerce › Abandoned Carts** sends reminders to customers who left products in the
cart. You set after how many hours a cart counts as abandoned, how many emails go out (up to
three), when, and with which coupon.

- The check runs once an hour and needs the [scheduler](./cronjob.md).
- A guest who never entered an email address cannot get a reminder.
- Create the coupon first, in **Ecommerce › Discounts**.
- The page shows when the check last ran and how many carts came back.

## Webhooks {#webhooks}

**Settings › Ecommerce › Webhooks** sends the data of an order to another system, for example your
accounting, when something happens: order placed, updated, completed or cancelled, shipping status changed,
payment status changed, cart abandoned.

- Enter one address per event and press **Test Webhook**.
- The address must be on the public internet, with a valid certificate when it is `https://`. Addresses
  inside your own network are refused.
- Webhooks are sent by the [queue worker](./deployment.md#the-queue). If none runs, nothing is sent.

## Emails

The shop sends emails for new, confirmed, cancelled and delivered orders, payments, returns, digital downloads and
more. Edit the texts in **Settings › Email**.
