# Event booking

## Introduction

Welcome to the heart of your event's digital experience—the **Event Booking feature**. From enhancing customer experience to revolutionizing reservation management, discover how this feature becomes the cornerstone of a great event.

## Overview

In admin dashboard, you also can have an overall look this Event Booking features with (Reports, Events, Orders, Tickets, Invoices)

![](images/orders/admin.png)

## Booking

Choose an event you want to participate and click to **Book Now** button.

![](images/orders/events.png)

![](images/orders/event-detail.png)

Next, you'll need to fill in the order form and ticket forms—this is where the excitement begins!

![](images/orders/order-form.png)

You can download invoice after you complete the order.

![](images/orders/invoice2.png)

> **_Congratulations!_** You will receive an email with tickets attached after completing your order. We're one step closer to making your event experience unforgettable!

You can also manage your orders in profile page.

![](images/orders/user-orders.png)

## Seats held during payment

When a buyer submits the order form, the seats are held while they pay, so two buyers cannot pay for the last seat.

- An unpaid order holds its seats for 60 minutes. Submitting the form again restarts the time.
- Orders paid by cash or bank transfer hold their seats for as long as the payment is pending. Cancel the order to free them.
- If an online payment arrives after the hold ended and the event is full, the order is not completed. The reason is shown on the order under **Payment review**, so you can add seats or refund the buyer.

To change the hold time, set it in `.env`, in minutes, then run `php artisan config:clear`:

```ini
EVENTS_BOOKING_RESERVATION_MINUTES=30
```

An event without a seat limit is never sold out.

## Coupons

Go to **Admin** → **Events Booking** → **Coupons** and click **Create coupon**.

| Field | Description |
|---|---|
| **Coupon code** | Up to 20 characters. Click **Generate code** for a random one |
| **Type** | Percentage (up to 100) or fixed amount |
| **Value** | The discount |
| **Quantity** | How many orders can use the coupon, or tick **Unlimited coupon** |
| **Expires date** / **Expires time** | When the coupon stops working, or tick **Never expired** |

Buyers click **You have a coupon code?** on the booking page and apply the code. A coupon works for every event.

An order takes one use of the coupon when it is submitted, and keeps it even if it is not paid yet. The use is given back when the order is cancelled, refunded or deleted.
