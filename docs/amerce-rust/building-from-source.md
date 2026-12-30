---
title: Building from source
description: Build Amerce Rust from its source code.
---

# Building from source

Your purchase includes the **source code** as well as the ready-built programs. Build from source
to add a plugin or a theme of your own, to change templates, or to run on a platform the release
has no program for.

## You need

- Rust 1.99 or newer (`rustup`)
- Node.js 22.18 or newer in the 22 line, 24.11 or newer in the 24 line, or 26 and newer (front-end build)
- MySQL 8.0.19+ or MariaDB 10.6+
- Internet access for the first build: Cargo downloads the dependencies, among them the
  [Laravel for Rust](https://github.com/laravel/rust-framework) framework

## Run it locally

```bash
cp .env.example .env              # then set DATABASE_URL
cargo run -- key:generate
npm install && npm run build
cargo run -- migrate
cargo run -- cms:theme:preset-sample amerce home-fashion   # optional sample shop, replaces the data
cargo run                          # http://localhost:8000
```

Every console command in these docs runs from source as `cargo run -- <command>`.
`npm run dev` runs the server, a queue worker and the asset watcher together and restarts the
server when a source file changes.

## Build for a server

```bash
npm install && npm run build
cargo build --release
```

The program is `target/release/amerce-rust`. A site needs it together with `public/`,
`resources/` and, for the sample shop, `database/sample/` and `database/seeders/`: the same layout as a release
([Installation](./installation.md)).

::: warning
Build on the same operating system and CPU as the server, or cross-compile for it. A program
built on macOS does not run on Linux, and one built on a new Linux may ask for a newer glibc than
an older server has.
:::

`scripts/package-release.sh` builds the release archive. With `cargo-zigbuild` and `zig`
installed it cross-compiles for Linux from another machine:

```bash
rustup target add x86_64-unknown-linux-gnu aarch64-unknown-linux-gnu
TARGETS="x86_64-unknown-linux-gnu aarch64-unknown-linux-gnu" scripts/package-release.sh
```

## Deploy your build

Replace the program, `public/` and `resources/`, migrate and restart, as in
[Replacing the program by hand](./deployment.md#replacing-the-program-by-hand).

::: danger A build of your own and the System Updater
The System Updater installs Botble's official release. It would **replace your build** and
everything you added to it. On a site that runs your own build, set
`CMS_ENABLE_SYSTEM_UPDATER=false` in `.env` and update by merging the new source into yours and
building again.
:::

The sample shops come with their own passwords ([Sample shops](./demo-mode.md)).

## Tests and checks

`make-test-env.sh` reads the database address from `.env` and needs `python3` and the `mysql` client.

```bash
scripts/make-test-env.sh           # once: writes .env.testing and creates the test database
cargo test
cargo clippy --all-targets -- -D warnings
cargo fmt
```

## Where things are

| Path | What |
|---|---|
| `src/core/` | Users and roles, media, settings, tables, the admin shell |
| `src/packages/` | Pages, menus, widgets, slugs, SEO, shortcodes, themes, sitemap, installer |
| `src/plugins/<id>/` | One folder per plugin; the list is `src/plugins/mod.rs` |
| `src/plugins/ecommerce/`, `payment/`, `marketplace/` | The shop |
| `src/plugins/fob_product_size_guide/` | Product size guides |
| `src/themes/amerce/` | The Amerce theme: options, presets, blocks, widgets, its own addresses |
| `resources/views/` | Templates ([MiniJinja](https://docs.rs/minijinja)) |
| `resources/lang/` | Translations |
| `database/migrations/` | Migrations, one folder per plugin |
| `public/` | Built assets, theme assets |
| `docs/` | Developer notes; `docs/adding-plugins-and-themes.md` is the full reference for the next two pages |
