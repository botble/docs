---
title: Scheduled tasks
description: Run the Amerce Rust scheduler with systemd or cron.
---

# Scheduled tasks

Some work runs on a schedule. The scheduler has to be running for any of it to happen.

| What | When |
|---|---|
| Give back the stock and coupons held by unpaid online payments | every 5 minutes |
| Cancel unpaid online orders, when [Pending Orders](./orders.md#pending-orders) is on | every 5 minutes |
| Find abandoned carts and send the reminders, when [Abandoned Carts](./orders.md#abandoned-carts) is on | every hour |
| Delete old carts, old abandoned cart records and expired shared wishlists | daily |
| Cancel account deletion requests that were not confirmed in time | daily |
| Renew the plans of vendors, remind them and end what is over, when [vendors pay by plan](./marketplace.md#subscription-plans) | every night |
| Send scheduled push notifications to the mobile app | every minute |
| Prune audit and request logs, clear upload leftovers, tell search engines about new content (IndexNow), refresh social login tokens | daily or hourly |

Use **one** of the two ways.

## A service (recommended)

`schedule:work` stays running and starts tasks when they are due. See the scheduler unit in
[Running on a server](./deployment.md#the-scheduler).

## Cron

```bash
# crontab of the site's user: crontab -e
* * * * * cd /var/www/example.com && ./amerce-rust schedule:run >> /dev/null 2>&1
```

This replaces the PHP edition's `php artisan schedule:run` line. Remove the PHP line when you move a
site over.

## Check it

**Platform Administration › Cronjob** shows the crontab line for your site and whether the
scheduler has run in the last ten minutes.

```bash
./amerce-rust schedule:list      # the tasks and when each runs next
```
