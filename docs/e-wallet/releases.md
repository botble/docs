# What's New

See what's been added, changed, or fixed in each version of E-Wallet.

## Version 1.1.6

**Released:** December 2026

- Fixed E-Wallet admin pages sending a signed-in store owner back to the login screen on Botble Ecommerce SaaS

## Version 1.1.5

**Released:** November 2026

- Added automatic deduction of refunded top-ups from the wallet balance
- Improved top-up screen to show admins why a paid top-up was not credited
- Improved top-up reliability for delayed payments and non-default currencies
- Improved security of wallet top-ups against duplicate or mismatched payments

## Version 1.1.4

**Released:** October 2026

- Fixed saving wallet settings turning off wallet payment at checkout

## Version 1.1.3

**Released:** October 2026

- Added compatibility with Botble Ecommerce SaaS: the licence is managed once by the platform, and stores no longer see licence screens
- Outbound webhooks are now signed (X-Webhook-Signature, HMAC-SHA256) and their URLs are checked on save and before sending; the signing secret is shown in wallet settings
- Fixed gift card codes using an outdated prefix in long-running queue workers
- Uninstalling the plugin now removes all of its tables
- Added missing Vietnamese translations

## Version 1.1.2

**Released:** August 2026

- Fixed top-up, withdrawal, gift card and transfer emails showing raw placeholder text instead of the customer name and amounts
- Completed translations for all 42 languages, including the wallet transfer and gift card strings that were previously missing

## Version 1.1.1

**Released:** August 2026

- Fixed transfer history columns showing without labels on mobile screens

## Version 1.1.0

**Released:** July 2026

- Added customer-to-customer wallet transfer with configurable limits, fees, and full transaction history
- Fixed the customer withdrawal page showing payout methods that were disabled in settings
- Fixed gift card minimum and maximum value limits being scaled incorrectly on the storefront
- Fixed cancelled, expired, and fully redeemed gift cards still being accepted at checkout
- Fixed refunded gift cards not being reactivated, leaving the restored balance unusable
- Fixed the default top-up limits so a fresh install no longer caps top-ups at 0.05

## Version 1.0.5

**Released:** March 2026

- Upgraded to Laravel 13
- Improved caching and database performance
- Improved overall stability and compatibility

## Version 1.0.4

**Released:** March 2026

- Added unified discount code & gift card input field at checkout (Shopify-style single input that auto-detects coupon vs gift card)
- Added setting toggle to merge or separate coupon and gift card input fields
- Added smart routing that skips already-applied discount types when applying codes
- Added individual remove buttons for both applied coupon and gift card states
- Moved wallet balance display into the wallet payment method item instead of a separate section above payment methods
- Improved checkout UX on mobile by always showing the discount input inline (no hidden bottom sheet)

## Version 1.0.2

**Released:** January 2026

- Added gift card feature with partial use option
- Added SePay and PayFS payment gateway support
- Improved multi-currency wallet support
- Enhanced bank transfer top-up flow
- Improved payment methods handling
- Improved error messages for insufficient balance and duplicate transactions
- Improved language dropdown
- Improved database structure for better performance
- Corrected translations

## Version 1.0.1

**Released:** December 2025

- Added license activation - You can now activate your E-Wallet license directly in the admin panel
- Fixed permissions - Resolved issues where some users couldn't access wallet features
- Multi-language support - Added translations for 40+ languages (Arabic, French, German, Japanese, Korean, Chinese, Vietnamese, and more)
- Improved email notifications - Better email templates for top-ups, withdrawals, and transactions
- Enhanced checkout - Improved the 'Pay with Wallet' option during checkout
- System improvements - Updated core components for better stability

## Version 1.0.0

**Released:** December 2025

This is the first release of E-Wallet!

### What's Included

#### For Your Customers

| Feature | Description |
|---------|-------------|
| **My Wallet Page** | Customers can see their balance and history |
| **Add Money** | Customers can top-up using credit card, PayPal, etc. |
| **Pay with Wallet** | Use wallet balance at checkout |
| **Get Refunds** | Refunds go directly to wallet |
| **Withdraw Money** | Request to transfer money to bank or PayPal |

#### For Store Admins

| Feature | Description |
|---------|-------------|
| **Dashboard** | See wallet statistics at a glance |
| **Manage Wallets** | View all customer wallets |
| **Adjust Balances** | Add or remove money from wallets |
| **Handle Top-ups** | Complete or cancel deposit requests |
| **Handle Withdrawals** | Approve or reject withdrawal requests |
| **View Transactions** | See all wallet activity |
| **Settings** | Configure limits, payment methods, and more |

#### Other Features

- Works in 30+ languages
- Secure transactions
- Complete transaction history
- Role-based admin access

### Requirements

To use E-Wallet, you need:

| Requirement | Version |
|-------------|---------|
| Botble CMS | 7.5.0 or newer |
| E-commerce Plugin | Must be installed |
| PHP | 8.3.0 or newer |

---

## Coming Soon

We're always working to improve E-Wallet. Future updates may include:

- Transfer money between customers
- Automatic recurring top-ups
- Wallet rewards and bonuses
- More payout options

---

## Questions?

- [How to upgrade](/e-wallet/upgrade)
- [Troubleshooting](/e-wallet/troubleshooting)
- [FAQ](/e-wallet/faq)
