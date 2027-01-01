// Display-name overrides for products whose slug doesn't title-case cleanly.
// Anything not listed here is derived from the directory name via title-case
// (e.g. `lara-mag` would default to `Lara Mag`; override below if wrong).
export const PRODUCT_LABELS: Record<string, string> = {
  cms: 'Botble',
  rust: 'Botble Rust CMS',
  'amerce-rust': 'Amerce Rust',
  hasa: 'HASA',
  'ai-kit': 'AI Kit',
  'lara-mag': 'LaraMag',
  'bb-form-builder': 'BB Form Builder',
  'bb-popup': 'BB Popup',
  'bb-store-locator': 'BB Store Locator',
  'pos-pro': 'POS Pro',
  'ecommerce-back-in-stock': 'Back in Stock',
  kyc: 'KYC Verification',
  'sms-gateways': 'SMS Gateways',
  snapcart: 'SnapCart',
  jobbox: 'JobBox',
  riorelax: 'RioRelax',
  'e-wallet': 'E-Wallet',
  'ecommerce-saas': 'Ecommerce SaaS',
  'martfury-rust': 'Martfury Rust',
  'shofy-rust': 'Shofy Rust',
  'carento-react-native': 'Carento (Mobile)',
  'real-estate-mobile-apps': 'FlexHome (Mobile)',
  'job-board-mobile-apps': 'Botble JobBoard (Mobile)',
}

// Products pinned to the top of the nav dropdown (kept in this order),
// before the rest is appended alphabetically.
export const PINNED_PRODUCTS = ['cms', 'rust']
