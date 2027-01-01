---
title: Requirements
description: What a server needs to run Shofy Rust.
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
- Memory: on a test server (AlmaLinux 8, 2 vCPUs, the Grocery sample shop) the web program used about 60 MB
  after its start and about 180 MB once its pages had been opened. Busy shops and large pictures need
  more. The database, the scheduler and the queue worker come on top.
- Disk: about 320 MB for the program of one platform and its files, plus your uploads and the database.
  Allow twice the size of the program and its files while an update runs.

## Database

- **MySQL 8.0.19 or newer**, or **MariaDB 10.6 or newer**
- Character set `utf8mb4`

PostgreSQL and SQLite are not supported.

## Reverse proxy and HTTPS

nginx (or another reverse proxy) in front of the program for TLS and static files. See
[Running on a server](./deployment.md).

The payment gateways and Shippo call your shop back from the internet (webhooks). They need a public address
with a valid HTTPS certificate.

## Outgoing connections

The program itself connects to the services you switch on: the payment gateways, Shippo, your
mail server, exchange rates, webhooks, and the license server. A firewall must let these
connections out.

## Background work

A shop needs two more processes next to the web program: the
[scheduler](./cronjob.md) and, with the default settings, a [queue worker](./deployment.md#the-queue).
They are the same program with another command.

## Not needed

PHP, Composer, Node.js and a Rust toolchain are **not** needed to run a release. Rust and
Node.js are needed only to [build from source](./building-from-source.md).
