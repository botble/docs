---
title: Import and export
description: Move products, prices, stock, categories, customers and orders in and out of Martfury Rust with CSV and Excel files.
---

# Import and export

Everything is in **Tools › Export/Import Data**. The page shows only what your role allows.

| Data | Export | Import |
|---|---|---|
| Products and variations | yes | yes |
| Product prices | yes | yes |
| Product inventory (stock) | yes | yes |
| Product specifications | yes | yes |
| Product categories | yes | yes |
| Customers | yes | yes |
| Orders | yes | no |
| License codes of digital products | no | yes, see below |
| Locations (countries, states, cities) | yes | yes |
| Pages, translations | yes | yes |

The active plugins add their own lines.

## Export

Choose the data, the columns and the format, then press **Export**. Orders can be filtered by
status and by a range of dates.

- **CSV** has no limit. An **Excel** file holds at most 10,000 rows: use CSV for more.
- A cell that a spreadsheet would run as a formula gets a `'` in front. This protects you when you
  open the file. Plain numbers and phone numbers are not changed.

## Import

1. Open the import page of the data.
2. **Download the example file** (CSV or Excel). Its columns are the ones the import reads. The page
   lists the rule of each column.
3. Fill in the file and drop it on the page. Accepted: **`.csv`** and **`.xlsx`**. Save older `.xls` files
   as `.xlsx` first. A file can have at most 64 MB.
4. The file is checked first. When a row is wrong, the page shows the row and the reason, and
   nothing is imported yet. Correct the file and upload it again.
5. Then the rows are saved, a part at a time. Keep the page open until it says that it is done.

![The import page of products](./images/import-products.webp)

::: tip
[Back up](./backup.md) before a big import. There is no undo button.
:::

### Products

- **Import type** on the page: all rows, products only or variations only.
- In the file, the `Import type` column says for each row whether it is a `product` or a `variation`. Put the variations of
  a product right after it.
- **Update existing products** changes the products you already have, found by ID or SKU. Rows
  that match no product are skipped. Leave it off to add new products.
- Pictures can be web addresses: the shop downloads them into the media library. A big file with
  many pictures takes longer.
- With more than one language, there are columns for the name, description and content of each language.

The easiest way to learn the format: create one product with variations by hand, export it, and look at the file.

### Only prices or stock

Use **Product prices** or **Product inventory**. Export the file, change the numbers and import it
again. The other data of the products stays as it is.

### Customers

A customer without a password in the file can choose one with "Forgot password".

### License codes

Import the codes of digital products at `/admin/tools/data-synchronize/import/product-license-codes`. The
file has two columns: the product's ID or SKU, and the code.

### Countries, states and cities

Open **Locations**. You can upload a file, or import the ready-made data of a country. The
program then downloads it, so the server needs access to the internet.

## The whole shop

To move or copy a complete shop, use a [backup](./backup.md), not these files. To move from the PHP
edition, use the [migration guide](./migrating-from-php.md).
