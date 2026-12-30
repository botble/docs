---
title: Invoices and labels
description: Invoice settings, templates and PDF languages, and shipping labels in Martfury Rust.
---

# Invoices and labels

## Invoices

The shop makes an invoice for each finished order. All of them are in **Ecommerce › Invoices**, where you can open,
print and download them. **Generate Invoices** makes the missing ones, for example for orders from before.

Customers download the invoice from their account. It is not available for a cancelled order.

![An invoice as the customer downloads it](./images/invoice.webp)

## Invoice settings

**Settings › Ecommerce › Invoices**:

| Field | Meaning |
|---|---|
| Company name, address, zip code, email, phone, tax ID, logo | What the invoice prints. A field you never saved takes the value of **Settings › Ecommerce › General**. |
| Add language support | For customers who read Arabic, Bengali or Chinese. See below. |
| Enable invoice stamp | Prints a stamp with the status of the payment, such as "Completed". A cancelled order says so. |
| Invoice code prefix | What the invoice number starts with, `INV-` by default. |
| Disable order invoice until order confirmed | Customers get the invoice only after you confirm the order. |
| Date format | How dates look on the invoice. |

### Languages

The PDF font covers Latin, Greek and Cyrillic letters. For **Arabic**, **Bengali** or **Chinese** choose the language
in **Add language support**. The fonts for them come with the program.

## Change the look of the invoice

**Settings › Ecommerce › Invoice Template** shows the HTML of the invoice, with a **Preview** button and a
list of the variables you can print, such as `{{ invoice.code }}`{v-pre}.

- For small changes, use the **Custom CSS** field.
- The template keeps the Twig syntax of the PHP edition. A template you changed there works here once
  its file is copied ([Migration guide](./migrating-from-php.md)).
- Give images a fixed width, such as `width: 150px`. An image with a width in percent inside a table can disappear.
- **Reset to default** brings the original template back.

## Shipping labels {#shipping-labels}

Print the label from the shipment (**Ecommerce › Shipments**) or from the order. It shows your
store as the sender (on a marketplace order, the vendor's), the customer's address, the amount to
collect for cash on delivery, and a QR code with the tracking link.

![A shipping label with the sender, the customer, the amount to collect and the QR code](./images/shipping-label.webp)

Change it in **Settings › Ecommerce › Shipping Labels**, in the same way as the invoice.

A label with postage comes from the carrier: see [Shippo](./shipping.md#shippo).

## Backup

The templates you changed are files in `storage/app/templates`. The Backup plugin does not hold them:
[copy that folder yourself](./backup.md#what-a-backup-does-not-hold).
