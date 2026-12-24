---
title: Scheduled tasks
description: Run the Botble Rust CMS scheduler with systemd or cron.
---

# Scheduled tasks

Some work runs on a schedule: clearing expired cache and upload leftovers, pruning audit and
request logs, pinging search engines about new content (IndexNow), refreshing social login
tokens. The scheduler has to be running for any of it to happen.

Use **one** of the two ways.

## A service (recommended)

`schedule:work` stays running and starts tasks when they are due. See the scheduler unit in
[Running on a server](./deployment.md#the-scheduler).

## Cron

```bash
# crontab of the site's user: crontab -e
* * * * * cd /var/www/example.com && ./botble-rust schedule:run >> /dev/null 2>&1
```

This replaces Botble PHP's `php artisan schedule:run` line. Remove the PHP line when you move a
site over.

## Check it

**Platform Administration › Cronjob** shows the crontab line for your site and whether the
scheduler has run in the last ten minutes.

```bash
./botble-rust schedule:list      # the tasks and when each runs next
```
