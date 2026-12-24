import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/nest/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/nest/upgrade' },
    ],
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/nest/installation-requirements' },
          { text: 'Using web interface', link: '/nest/installation-web-interface' },
          { text: 'Using command line', link: '/nest/installation-command-line' },
          { text: 'Using Docker', link: '/nest/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/nest/ssl' },
      { text: 'License', link: '/nest/license' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Setup homepage', link: '/nest/usage-homepage' },
      { text: 'Menu', link: '/nest/usage-menu' },
      { text: 'Theme options', link: '/nest/usage-theme-options' },
      { text: 'Widgets', link: '/nest/usage-widgets' },
      { text: 'Contact information', link: '/nest/usage-contact-information' },
      { text: 'Custom CSS/JS', link: '/nest/usage-custom-css-js' },
      { text: 'Translation', link: '/nest/plugin-translation' },
      { text: 'Multi-language', link: '/nest/usage-multi-language' },
      { text: 'Google Analytics', link: '/nest/usage-analytics' },
      { text: 'Media - Setup Amazon S3', link: '/nest/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/nest/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/nest/usage-media-wasabi' },
      { text: 'Setup email', link: '/nest/usage-email' },
      { text: 'Backup', link: '/nest/plugin-backup' },
      { text: 'Currencies', link: '/nest/usage-currencies' },
      { text: 'Catalog mode', link: '/nest/usage-catalog-mode' },
      { text: 'Setup social login', link: '/nest/usage-social-login' },
      { text: 'Location', link: '/nest/usage-location' },
      { text: 'Invoice template', link: '/nest/invoice-template' },
      { text: 'Ads', link: '/nest/usage-ads' },
      { text: 'Setup cronjob', link: '/nest/cronjob' },
      { text: 'Newsletter', link: '/nest/usage-newsletter' },
    ],
  },
  {
    text: 'Marketplace',
    items: [
      { text: 'Vendor Subscriptions', link: '/nest/usage-marketplace-subscriptions' },
    ],
  },
  {
    text: 'Development',
    items: [
      { text: 'Rename theme', link: '/nest/theme-rename' },
      { text: 'API', link: '/nest/api' },
    ]
  }
] satisfies DefaultTheme.SidebarItem[]
