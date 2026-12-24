# Catalog Mode

Catalog mode turns the shop into a product catalog: customers can browse, search and filter, but cannot add products to a cart or check out. Use it for a showroom, a "contact us for a price" site, or a site where products are sold elsewhere.

## Enable catalog mode

Go to `Settings` -> `Ecommerce` -> `Shopping` and turn off **Enable shopping cart**.

- The cart and buy buttons are removed from the storefront.
- The cart page and all cart links return a 404.
- Products, categories, search, filters, reviews, wishlist and compare keep working. Wishlist and compare have their own switches on the same page.

Turn the option on again to reopen the shop.

## Hide prices

On the same page, turn on **Hide product price**. Prices are then removed from product pages, product lists, variations, the compare page, structured data for search engines, and the API.

::: warning
**Hide product price** works only while the shopping cart is disabled. With the cart on, prices are always shown.
:::

**Hide product price when it is zero** is a separate option. It hides the price only for products priced at 0, and works with the cart on or off.

## Link products to another store

In catalog mode, a product with an **External URL** shows a **Buy on External Store** button that opens the link in a new tab. Fill in the field on the product form.

With the cart on, you can do the same for single products: turn on **External product** and fill in **External URL**.

## Mobile app and API

While the cart is disabled, the cart, coupon and checkout endpoints of the API return status 404 with this answer:

```json
{
    "error": true,
    "error_code": "cart_disabled",
    "message": "Shopping cart is disabled."
}
```

Apps can use `error_code` to hide the cart. Older versions of the Ecommerce plugin do not send it: update to 3.11.11 or later.
