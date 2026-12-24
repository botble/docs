import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/wowy/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/wowy/upgrade' },
    ],
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/wowy/installation-requirements' },
          { text: 'Using web interface', link: '/wowy/installation-web-interface' },
          { text: 'Using command line', link: '/wowy/installation-command-line' },
          { text: 'Using Docker', link: '/wowy/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/wowy/ssl' },
      { text: 'License', link: '/wowy/license' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Setup homepage', link: '/wowy/usage-homepage' },
      { text: 'Menu', link: '/wowy/usage-menu' },
      { text: 'Theme options', link: '/wowy/usage-theme-options' },
      { text: 'Widgets', link: '/wowy/usage-widgets' },
      { text: 'Ads', link: '/wowy/usage-ads' },
      { text: 'Custom CSS/JS', link: '/wowy/usage-custom-css-js' },
      { text: 'Translation', link: '/wowy/plugin-translation' },
      { text: 'Multi-language', link: '/wowy/usage-multi-language' },
      { text: 'Google Analytics', link: '/wowy/usage-analytics' },
      { text: 'Media - Setup Amazon S3', link: '/wowy/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/wowy/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/wowy/usage-media-wasabi' },
      { text: 'Setup email', link: '/wowy/usage-email' },
      { text: 'Backup', link: '/wowy/plugin-backup' },
      { text: 'Newsletter', link: '/wowy/usage-newsletter' },
      { text: 'Currencies', link: '/wowy/usage-currencies' },
      { text: 'Catalog mode', link: '/wowy/usage-catalog-mode' },
      { text: 'Setup social login', link: '/wowy/usage-social-login' },
      { text: 'Location', link: '/wowy/usage-location' },
      { text: 'Invoice template', link: '/wowy/invoice-template' },
      { text: 'Setup cronjob', link: '/wowy/cronjob' },
      { text: 'Newsletter', link: '/wowy/usage-newsletter' },
    ],
  },
  {
    text: 'Development',
    items: [
      { text: 'Rename theme', link: '/wowy/theme-rename' },
      { text: 'API', link: '/wowy/api' },
    ]
  }
] satisfies DefaultTheme.SidebarItem[]
