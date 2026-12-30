---
title: Requirements
description: What a server needs to run Botble Rust CMS.
---

# Requirements

## Server

- A **VPS or dedicated server** where you can run a long-lived program and edit the nginx
  configuration. Shared hosting cannot run it.
- One of the platforms the release ships a program for:

  | Platform | Folder in the release |
  |---|---|
  | Linux x86_64 (glibc 2.28 or newer: AlmaLinux / Rocky 8+, Debian 10+, Ubuntu 18.10+) | `bin/linux-x86_64/` |
  | Linux ARM64 (same glibc) | `bin/linux-aarch64/` |
  | macOS on Apple Silicon | `bin/macos-aarch64/` |

  Other platforms (Windows, macOS on Intel, musl-based Linux such as Alpine) are not in the
  release: [build from source](./building-from-source.md).
- About 150 MB of disk for the program and its files (allow twice that while an update runs), plus
  your uploads. The demo site uses about
  60 MB of memory.

::: tip
The public demo runs the Linux x86_64 program on AlmaLinux 8 with MariaDB 10.6.
:::

## Database

- **MySQL 8.0.19 or newer**, or **MariaDB 10.6 or newer**
- Character set `utf8mb4`

PostgreSQL and SQLite are not supported.

## Reverse proxy

nginx (or another reverse proxy) in front of the program for TLS and static files. See
[Running on a server](./deployment.md).

## Not needed

PHP, Composer, Node.js and a Rust toolchain are **not** needed to run a release. Rust and
Node.js are needed only to [build from source](./building-from-source.md).
