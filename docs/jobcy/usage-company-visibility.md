---
title: Company visibility packages
description: Sell employers a package that keeps their company profile public for a number of months.
---

# Company visibility packages

Company visibility packages let you charge employers for a public company profile. While a company has an active visibility period, its profile works as usual. When the period ends, the company profile is hidden until the employer buys or renews a package.

The feature is off by default. Sites that do not turn it on see no change.

## What a hidden company looks like

When a company has no active visibility period:

- Its company page returns "404 Not Found", description included. Admins can still preview it.
- The company box on its job pages is hidden.
- It is left out of company lists, company shortcodes, the sitemap and the API.
- Its logo and name stay on job pages and job cards, but without a link to the company page.
- Its jobs stay listed, and a keyword search for the company name still finds them.

## Before you start

The feature uses the credits system, so turn that on first:

1. Go to **Admin** → **Settings** → **Job Board** → **General**.
2. Turn on **Enable credits system**.

The **Company visibility packages** option and the company end dates only appear while the credits system is on.

![Company visibility packages setting](./images/job-board-settings-company-visibility.png)

## Step 1: Set the end date of existing companies

::: warning
Turning the feature on hides **every company that has no end date**. On a site that already has companies, give them their dates first.
:::

You can set the dates while the feature is still off:

- **One company:** go to **Admin** → **Job Board** → **Companies**, edit the company and set **Public profile visible until**. The profile stays public until the end of that day.
- **Many companies:** in the companies list, tick the companies, open **Bulk changes** and choose **Public profile visible until**.

The companies list shows the end date in the **Public profile visible until** column, or a **Hidden** badge for companies without an active period.

![Companies list with the visible until column](./images/job-board-companies-visible-until.png)

## Step 2: Create a visibility package

1. Go to **Admin** → **Job Board** → **Packages** and click **Create**.
2. Set **Type** to **Company visibility**. The type cannot be changed after the package is created.
3. Set **Duration (months)**: how long one purchase keeps the company public (1 to 36, default 12).
4. Set the price, then save.

For a free package (price 0), **Limit purchase by account** is required, so a free package cannot be claimed again and again.

![Company visibility package form](./images/job-board-package-company-visibility.png)

## Step 3: Turn the feature on

1. Go to **Admin** → **Settings** → **Job Board** → **General**.
2. Turn on **Company visibility packages** and save.

## How employers buy or renew

Employers open **Packages** in their account dashboard (`/account/packages`). Visibility packages are shown in a separate **Company visibility** section, with each of their companies and its status.

The employer picks a company and clicks **Buy or renew**, then pays with any payment method you have set up. Coupons work here too, see [Coupons](./usage-coupons.md).

![Company visibility section on the employer Packages page](./images/job-board-employer-company-visibility.png)

When the payment completes, the company end date is extended by the package duration:

- If the company is still visible, the months are added to its current end date, so renewing early loses nothing.
- If it is hidden, the period starts on the day of the purchase.

Visibility packages are not offered in the mobile app API.

## Reminder emails

Every day at 09:00, the employers of a company get an email **30 days** and again **7 days** before its profile is hidden. Each reminder is sent once per period; a new end date starts the reminders again.

- The reminders need the Laravel scheduler cron job on your server, see [Setup cronjob](/cms/cronjob).
- To edit the text, go to **Admin** → **Settings** → **Email templates** and open **Company visibility ending soon** in the Job Board list. See [Setup email](/cms/usage-email).

## Turning the feature off

Turn off **Company visibility packages** to make every company public again. The end dates are kept, so turning the feature back on later restores the same periods.
