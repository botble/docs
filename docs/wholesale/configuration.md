# Configuration

All wholesale settings are in one place: **Wholesale > Settings** in your admin panel.

![Wholesale Settings](./images/settings.png)

## Core Settings

### Enable Wholesale

Turns the entire wholesale system on or off without deactivating the plugin. When disabled, all customers see regular retail prices.

**Default:** Enabled

### Require Approval for Wholesale Registration

Controls what happens when someone submits a wholesale application at `/wholesale/register`:

- **Enabled** (default) - Applications go to "Pending" status. You must approve them manually at **Wholesale > Applications**.
- **Disabled** - Applications are auto-approved. Customers get wholesale access immediately.

### Enable Wholesale Registration

Controls whether the "Wholesale Account" menu item appears in the customer dashboard. When disabled, customers cannot apply for wholesale access through the frontend. You can still assign customers to groups manually in admin.

**Default:** Enabled

### Only Approved Wholesale Customers Can See Prices and Order

Turns your store into a members-only shop. Customers can still register, but only customers in a published wholesale group see prices and can order.

- **Disabled** (default) - Prices and the cart work as normal for everyone.
- **Enabled** - Guests and customers who are not approved yet see "Please log in to view prices" on the product page instead of the price. Prices are hidden everywhere (product cards, product page, quick view, filters, search, mobile app API), and Add to Cart, Buy Now, the cart and checkout are blocked for them.

Approved wholesale customers, and admins who are logged in, see prices and order normally. This option takes priority over **Enable Wholesale Pricing for Guests**.

::: tip
Combine it with **Require Approval** so you decide who gets access. A customer is approved as soon as they are in a published wholesale group, either through an approved application or because you added them to a group on the customer's edit page.
:::

::: warning
Needs a recent Ecommerce core (the theme update that ships with this Wholesale version). On an older core, the settings page shows a notice and the option has no effect. If you use a full-page cache in front of the site (LiteSpeed Cache, Cloudflare APO), make sure it bypasses logged-in customers.
:::

### Allow Customers in Multiple Groups

- **Enabled** (default) - A customer can belong to multiple groups. When groups give different discounts, the customer gets the largest one (see [Discount Resolution](#discount-resolution)).
- **Disabled** - Each customer can belong to only one group at a time.

### Enable Wholesale Pricing for Guests

- **Disabled** (default) - Only logged-in wholesale customers get wholesale prices.
- **Enabled** - Wholesale pricing rules apply to everyone, including guests. Uses the [default customer group](#default-customer-group) for pricing.

### Default Customer Group

Select which customer group is used for:
- Auto-approved wholesale registrations (when approval is disabled)
- Guest wholesale pricing (when enabled for guests)

Only published customer groups appear in this dropdown. You need to [create at least one group](/wholesale/usage/customer-groups) first.

### Discount Resolution

When a customer belongs to multiple groups with different discounts, they always get the **largest** discount. If they're in Gold (20% off) and Silver (15% off), they get 20%. There is no setting to change this.

::: tip
This only matters when **Allow Customers in Multiple Groups** is enabled.
:::

### Enable Wholesale in Vendor Dashboard

Only appears if the Marketplace plugin is active. When enabled, vendors can manage wholesale pricing from their dashboard.

**Default:** Disabled

## Appearance Settings

These control how the wholesale pricing table looks on product pages.

### Visual Style

Choose from four styles for the pricing tier table (default: Minimal):

| Style | Description |
|-------|-------------|
| **Modern** | Contemporary design with gradient accents |
| **Minimal** | Clean, simple layout |
| **Classic** | Traditional table styling |
| **Elegant** | Refined look with subtle borders |

### Colors

Customize the pricing table colors to match your theme:

| Setting | What it controls | Default |
|---------|-----------------|---------|
| **Primary Color** | Highlights, active tier indicator, accents | `#3b82f6` |
| **Header Text Color** | Pricing table header text | `#1e293b` |
| **Price Color** | Discounted price per unit | `#b91c1c` |
| **Discount Badge Color** | Discount percentage badges | `#3b82f6` |
| **Savings Text Color** | "Save $X.XX" text in the savings column | `#166534` |
| **Border Color** | Table borders | `#e5e7eb` |

## Display Options

### Automatically Display Pricing Box

Shows the wholesale box on product pages even if your theme does not include the product page hook. Turn it off if you place the box manually in your theme.

**Default:** Enabled

### Show Pricing Table

When enabled, product detail pages show a pricing tier table to wholesale customers. This table lists all quantity tiers and their prices.

**Default:** Enabled

When you enable this, additional options appear:

### Display Mode

- **Full** - Shows all columns including savings
- **Compact** - Hides the savings column for a simpler view

### Show Icon

Adds an icon to the pricing table header. Choose from: receipt, package, store, tag, discount, cart, delivery, or chart.

### Show Original Price

When enabled, shows the original retail price with a strikethrough next to the discounted wholesale price.

### Show Savings Column

When enabled, adds a "You Save" column to the pricing table showing how much the customer saves at each tier.

## Setting Up Your Site: Recommended Configuration

### For a standard B2B store

1. **Enable Wholesale** - On
2. **Require Approval** - On (you want to verify business customers)
3. **Only Approved Wholesale Customers Can See Prices and Order** - On if your prices are confidential
4. **Multiple Groups** - Off (start simple with one group per customer)
5. **Show Pricing Table** - On
6. **Display Mode** - Full
7. **Show Savings** - On

### For a hybrid B2B/B2C store

1. **Enable Wholesale** - On
2. **Require Approval** - On
3. **Only Approved Wholesale Customers Can See Prices and Order** - Off (retail customers must still see prices)
4. **Multiple Groups** - On (customers can be in a "Seasonal Promo" group AND their base group; they get the best discount)

### For open wholesale (no approval)

1. **Enable Wholesale** - On
2. **Require Approval** - Off
3. **Default Customer Group** - Select your base wholesale group
4. **Enable Wholesale Pricing for Guests** - On if you want visitors to see the tier table before registering

## Permissions

Wholesale adds these permissions that you can assign to admin roles at **Admin > Users > Roles**:

| Permission | What it allows |
|------------|---------------|
| `wholesale.customer-groups.index` | View customer groups list |
| `wholesale.customer-groups.create` | Create new customer groups |
| `wholesale.customer-groups.edit` | Edit existing customer groups |
| `wholesale.customer-groups.destroy` | Delete customer groups |
| `wholesale.pricing-rules.index` | View pricing rules list |
| `wholesale.pricing-rules.create` | Create new pricing rules |
| `wholesale.pricing-rules.edit` | Edit existing pricing rules |
| `wholesale.pricing-rules.destroy` | Delete pricing rules |
| `wholesale.index` | Access the Wholesale menu |
| `wholesale.products.index` | View wholesale products list |
| `wholesale.applications.index` | View wholesale applications |
| `wholesale.applications.edit` | Approve or reject applications |
| `wholesale.applications.destroy` | Delete applications |
| `wholesale.settings` | Access wholesale settings page |

### Suggested role setups

**Store Manager** - All wholesale permissions

**Sales Staff** - View groups, view rules, view and approve applications. No settings access.

**Customer Service** - View groups, view applications. Cannot approve or change settings.
