---
title: Car Rental / Listing
description: On Auxero, Carento and other car-manager scripts, vehicle vendor verification is handled by plugins/car-manager itself. The KYC Verification plugin runs alongside it.
---

# Car Rental / Listing (Auxero, Carento)

`plugins/car-manager`, the plugin behind **Auxero** and **Carento**, ships its own identity verification flow for vehicle vendors. The KYC Verification plugin does **not** manage car-manager submissions and does not gate car listings or bookings.

::: warning
You do not need the KYC Verification plugin to verify vehicle vendors on Auxero or Carento. Use the KYC settings in car-manager.
:::

## Running both plugins

When `plugins/car-manager` is active, the KYC Verification plugin runs in **parallel mode**: it shows a "Car Manager KYC detected" notice on its settings page and leaves car-manager submissions alone.

- **Vehicle vendor verification**: configure it in the **Car Manager** settings.
- **Other scopes**: if your site also runs `plugins/ecommerce`, `plugins/marketplace`, `plugins/real-estate` or `plugins/job-board`, the KYC Verification plugin works for those as usual.

## See also

- [Ecommerce (Customer KYC)](./ecommerce.md)
- [Marketplace (Vendor KYC)](./marketplace.md)
- [Checkout & Listing Gates](./gates.md)
