---
title: Job URL format
description: Build job permalinks from the job title, or from the company name and the job title.
---

# Job URL format

By default, the address of a job is built from its title, for example `/jobs/senior-php-developer`. You can add the company name in front of it instead, for example `/jobs/botble-senior-php-developer`.

## Change the format

1. Go to **Admin** → **Settings** → **Job Board** → **General**.
2. Under **Job URL format**, choose **Job title** or **Company name + job title**, then save.

![Job URL format setting](./images/job-board-settings-job-url-format.png)

## How it works

- The format only applies to **new jobs**, whether an admin, an employer or the mobile app creates them. Existing jobs keep their URLs, so old links and search rankings are not affected.
- A number is added at the end (`-2`, `-3`, ...) only when two jobs would get the same URL.
- Anonymous jobs (company name hidden) always use the job title only, so their URL does not reveal the company.
- A permalink typed by hand in the job form is kept as it is.
- If a job whose URL starts with the company name is later made anonymous or moved to another company, its URL is rebuilt so it no longer shows the old company name. A permalink you change in the same save is kept.

To change the URL of an existing job, edit the job and change its permalink.
