---
title: Coupons
description: Give employers discount codes for job board packages, for all packages or only some of them.
---

# Coupons

Coupons give employers a discount when they buy a package from **Packages** in their account dashboard.

## Create a coupon

1. Go to **Admin** → **Job Board** → **Coupons** and click **Create**.
2. Enter a **Coupon code**, or click **Generate code**.
3. Choose the **Type** (percentage or fixed amount) and the **Value**.
4. Either tick **Unlimited coupon**, or enter a **Quantity**: how many times the coupon can be used.
5. Set an expiry date, or tick **Never expired**, then save.

## Limit a coupon to some packages

By default a coupon works for every package. To allow it only for some of them:

1. Tick **Limit to packages** on the coupon form.
2. In **Packages**, select the packages the coupon is for, then save.

![Coupon limited to packages](./images/job-board-coupon-limit-to-packages.png)

The coupons list shows the packages each coupon is limited to, or **All packages**.

If an employer enters the code while buying another package, the coupon is refused with "This coupon cannot be used for this package."

This works for credit packages and for [company visibility packages](./usage-company-visibility.md).

## Coupon hold during online payment

When an employer pays online with a coupon, one use of the coupon is held for them while they pay, so a limited coupon cannot run out in the middle of a payment. If the payment is not completed, the use is released again.

The hold time is set in **Admin** → **Settings** → **Job Board** → **General** → **Coupon hold (minutes)**. The default is 120 minutes.
