---
title: Running on a server
description: Run Botble Rust CMS under systemd behind nginx on Linux.
---

# Running on a server

The program listens on a local port. nginx stands in front of it, terminates TLS and serves the
files in `public/`.

```
visitor ──https──▶ nginx ──http──▶ botble-rust serve (127.0.0.1:8000)
```

The examples use the folder `/var/www/example.com`, the user `www-data` and port `8000`. Replace
them with yours.

## The service

Create `/etc/systemd/system/example.com.service`:

```ini
[Unit]
Description=Botble Rust CMS (example.com)
After=network-online.target mysqld.service mariadb.service
Wants=network-online.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/example.com
ExecStart=/var/www/example.com/botble-rust serve --host 127.0.0.1 --port 8000
Restart=always
RestartSec=2
KillMode=mixed
TimeoutStopSec=20
LimitNOFILE=65535
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

```bash
chown -R www-data:www-data /var/www/example.com
systemctl daemon-reload
systemctl enable --now example.com
journalctl -u example.com -f        # the program's log
```

::: warning Emails not going out?
An earlier version of this page had `NoNewPrivileges=true` in the service file. Postfix then refuses
mail sent through the server's `sendmail` (`postdrop: ... Permission denied` in the log), and that is
the mailer until you choose another one. Remove the line, then run `systemctl daemon-reload` and
`systemctl restart example.com`; do the same for the scheduler and queue services. With SMTP or an
email service in **Settings › Email** the line does no harm.
:::

## The scheduler

Scheduled tasks (cache clean-up, log pruning, sitemap pings) need the scheduler. Run it as a
second service, the same unit with another command:

```ini
# /etc/systemd/system/example.com-scheduler.service
[Unit]
Description=Botble Rust CMS scheduler (example.com)
After=network-online.target mysqld.service mariadb.service

[Service]
User=www-data
Group=www-data
WorkingDirectory=/var/www/example.com
ExecStart=/var/www/example.com/botble-rust schedule:work
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

A crontab line works as well: see [Scheduled tasks](./cronjob.md).

## The queue

Set `QUEUE_CONNECTION=sync` in `.env` and jobs run inside the request: no worker is needed. This
is what the public demo does.

With the default `QUEUE_CONNECTION=database`, run a worker as a third service
(`ExecStart=/var/www/example.com/botble-rust queue:work`).

## nginx

Inside the site's `server { ... }` block (TLS, `server_name` and logs are your own):

```nginx
http2 on;                       # nginx before 1.25.1: `listen 443 ssl http2;` instead
root /var/www/example.com/public;
client_max_body_size 64m;

# The program does not compress. Without this the pages, styles and scripts are sent at full size.
gzip on;
gzip_vary on;
gzip_proxied any;
gzip_comp_level 5;
gzip_min_length 1024;
gzip_types text/css text/javascript application/javascript application/json application/xml image/svg+xml font/ttf;

location / {
    try_files $uri @botble_rust;
}

# Never run what visitors uploaded.
location ~* ^/storage/.*\.(php|phtml|phar|pl|py|cgi|sh)$ { return 403; }

location ~* \.(?:css|js|mjs|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|mp4|webm)$ {
    try_files $uri @botble_rust;
    expires 30d;
    add_header Cache-Control "public";
    access_log off;
}

location @botble_rust {
    proxy_pass http://127.0.0.1:8000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $http_connection;
    proxy_read_timeout 300s;
}
```

::: warning
Every static-file `location` must fall back to the program (`try_files $uri @botble_rust`).
Uploaded files live in `storage/app/public`, not in `public/`, and the program serves them at
`/storage/...`. A static rule that answers 404 by itself hides every uploaded image.
:::

Then, in `.env`:

```ini
APP_URL=https://example.com
TRUSTED_PROXIES=127.0.0.1
```

`TRUSTED_PROXIES` makes the program read the visitor's address and `https` from nginx's
headers. Without it every visitor shares nginx's address, and the sign-in limits apply to all of
them at once. Behind a CDN such as Cloudflare, also restore the visitor's address in nginx
(`real_ip`).

## Checklist

- [ ] `APP_ENV=production` and `APP_DEBUG=false`
- [ ] `APP_URL` is the public `https://` address
- [ ] `TRUSTED_PROXIES` names your proxy
- [ ] On MariaDB, `DATABASE_URL` starts with `mariadb://`
- [ ] The service user owns the site folder
- [ ] The scheduler runs (**Platform Administration › Cronjob** shows "working")
- [ ] `https://example.com/up` answers 200 (health check for your monitoring)
- [ ] [Backups](./backup.md) are scheduled

## Replacing the program by hand

A running program cannot be overwritten. Copy the new one next to it and rename, and bring the
`public/` and `resources/` of the same version with it:

```bash
cp -r /path/to/new/public /path/to/new/resources .
cp /path/to/new/botble-rust botble-rust.new
mv -f botble-rust.new botble-rust
./botble-rust migrate --force
systemctl restart example.com example.com-scheduler
```

The [System Updater](./updating.md) does all of this for you.
