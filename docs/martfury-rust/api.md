---
title: REST API
description: Switch on the REST API of Martfury Rust, sign customers in, and the list of addresses.
---

# REST API

The REST API lets a mobile app or another program read the catalogue, fill a cart and work with a
customer's account. This page is for the developer of that app.

## Switch it on

The API is off by default. Go to **Settings › API**:

| Setting | Meaning |
|---|---|
| Enable API | While it is off, every address answers **503**. |
| API Key | Optional. When it is set, every request must send it in the `X-API-KEY` header. Without it the answer is **401**. |
| Push notifications | Firebase project and service account, to send messages to your app. |

::: warning
Leave the API key empty if you use [Shippo](./shipping.md#shippo): Shippo cannot send it, so its tracking
updates would be refused.
:::

**View API Docs** on the same page opens the full list of addresses with their fields, as your shop
answers them. The list below is a summary.

## Basics

- Every address starts with `https://example.com/api/v1`.
- Answers are JSON.
- `?currency=EUR` or the `X-CURRENCY` header chooses the currency of the prices.
- `?language=fr` or the `X-LANGUAGE` header chooses the language.
- `per_page` sets the size of a list. The maximum is 100, and 50 for some lists.

```bash
curl -H "X-API-KEY: your-key" "https://example.com/api/v1/ecommerce/products?per_page=20&currency=EUR"
```

## Sign a customer in

`POST /login` with `email` and `password` answers with a token. Send it with the next requests:

```
Authorization: Bearer the-token
```

The token belongs to the customer: it opens their orders, addresses and account, and nothing else.
`GET /logout` ends all tokens of the account. The token of an admin is refused on the customers' addresses.

Admins make tokens of their own on the API pages of the settings (**New Sanctum Token**). A token is
shown once. Copy it then.

## Addresses

"Token" means that the customer must be signed in.

### Account

| Method | Address | Token |
|---|---|---|
| POST | `/register`, `/login`, `/email/check`, `/password/forgot`, `/resend-verify-account-email` | |
| GET | `/logout` | yes |
| GET, PUT | `/me` | yes |
| POST | `/update/avatar` | yes |
| PUT | `/update/password` | yes |
| GET, PUT | `/settings` | yes |
| POST | `/device-tokens` | |
| GET | `/device-tokens`, `/notifications`, `/notifications/stats` | yes |

### Catalogue

| Method | Address |
|---|---|
| GET | `/ecommerce/products`, `/ecommerce/products/search`, `/ecommerce/products/{slug}` |
| GET | `/ecommerce/products/{slug}/related`, `/cross-sale`, `/up-sale`, `/reviews`, `/faqs`, `/specifications`, `/flash-sale` |
| GET | `/ecommerce/product-variation/{id}` |
| GET | `/ecommerce/product-categories`, `/ecommerce/product-categories/{slug}`, `/ecommerce/product-categories/{id}/products` |
| GET | `/ecommerce/brands`, `/ecommerce/brands/{slug}`, `/ecommerce/brands/{id}/products` |
| GET | `/ecommerce/filters`, `/ecommerce/flash-sales`, `/ecommerce/coupons` (the coupons shown at the checkout to everyone) |
| GET | `/ecommerce/countries`, `/ecommerce/currencies`, `/ecommerce/currencies/current` |

### Cart and checkout

| Method | Address | Token |
|---|---|---|
| GET, POST, PUT, DELETE | `/ecommerce/cart/{id}` | |
| POST | `/ecommerce/cart/refresh` | |
| POST | `/ecommerce/cart/sync` (a guest's cart becomes the customer's) | yes |
| POST | `/ecommerce/coupon/apply`, `/ecommerce/coupon/remove` | |
| POST | `/ecommerce/checkout/taxes/calculate` | |
| GET | `/ecommerce/checkout/cart/{id}` (opens the checkout page of the shop) | |
| POST, GET, DELETE | `/ecommerce/wishlist/{id}`, `/ecommerce/compare/{id}` | |

`POST /ecommerce/cart` without an id starts a cart. **The payment itself is made on the shop's checkout
page**: the app opens it for the cart. The page works on a copy of a guest's cart, which is emptied with
the copy once the order is placed.

A guest's cart is named by its UUID everywhere, also in `cart_id` of the coupon calls and `guest_cart_id` of
`cart/sync`. Adding a product counts what is in the cart already against the product's largest quantity.

### Orders and the customer's data

| Method | Address | Token |
|---|---|---|
| GET | `/ecommerce/orders`, `/ecommerce/orders/{id}`, `/ecommerce/orders/{id}/invoice` | yes |
| POST | `/ecommerce/orders/{id}/cancel`, `/confirm-delivery`, `/upload-proof` | yes |
| GET, POST | `/ecommerce/order-returns` | yes |
| GET | `/ecommerce/order-returns/{id}`, `/ecommerce/orders/{id}/returns` | yes |
| POST | `/ecommerce/orders/tracking` | |
| GET, POST | `/ecommerce/addresses` | yes |
| PUT, DELETE | `/ecommerce/addresses/{id}` | yes |
| GET, POST | `/ecommerce/reviews` | yes |
| DELETE | `/ecommerce/reviews/{id}` | yes |
| GET | `/ecommerce/downloads`, `/ecommerce/downloads/{id}` | yes |
| POST | `/ecommerce/delete-account`, `/ecommerce/delete-account/verify` | yes |

### Marketplace

These addresses answer while the [marketplace](./marketplace.md) plugin is on.

| Method | Address | Token |
|---|---|---|
| GET | `/marketplace/stores` (`q` searches the names) | |
| GET | `/marketplace/stores/{slug}` (the store and a page of its products) | |
| POST | `/marketplace/stores/{id}/contact` (`content`; a guest also sends `name` and `email`) | |
| POST | `/marketplace/vendors/register` (a new customer with a store) | |
| POST | `/marketplace/become-vendor` (`shop_name`, `shop_phone`, `shop_url`) | yes |

Only published stores are listed. The phone, email and address of a store follow the marketplace settings that
hide them. Products, carts, wishlists and compare lists name the store of each product in `store`.

### Content

`GET /pages`, `/pages/{id}`, `/posts`, `/posts/{slug}`, `/categories`, `/tags`, `/search` (the blog's search),
`/languages`, `/languages/current`, `/ads`, `/simple-sliders`. Each belongs to its plugin and
answers 404 while the plugin is off.

## Limits

| What | Limit |
|---|---|
| Sign in, forgotten password, resend the confirmation | 10 a minute for an email address, 30 a minute for a client |
| Register | 20 a minute for a client |
| Coupons, order lookups, downloads | 30 a minute |
| Starting carts, wishlists and compare lists (calls without an id) | 30 a minute for a guest |
| Asking to delete an account (each sends an email) | 3 a minute |
| Checking the code of an account deletion | 5 a minute |
| Messages to stores, vendor registrations | 5 a minute for a client, each |
| Products in one cart, wishlist or compare list | 100 |

A request over a limit is refused with **429**. Wait a minute and try again.
