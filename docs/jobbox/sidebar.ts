import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/jobbox/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/jobbox/upgrade' },
    ],
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/jobbox/installation-requirements' },
          { text: 'Using web interface', link: '/jobbox/installation-web-interface' },
          { text: 'Using command line', link: '/jobbox/installation-command-line' },
          { text: 'Using Docker', link: '/jobbox/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/jobbox/ssl' },
      { text: 'License', link: '/jobbox/license' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Setup homepage', link: '/jobbox/usage-homepage' },
      { text: 'Setup theme', link: '/jobbox/usage-theme' },
      { text: 'Setup menus', link: '/jobbox/usage-menu' },
      { text: 'Widgets', link: '/jobbox/usage-widgets' },
      { text: 'Custom CSS/JS', link: '/jobbox/usage-custom-css-js' },
      { text: 'Translation', link: '/jobbox/plugin-translation' },
      { text: 'Email', link: '/jobbox/usage-email' },
      { text: 'Multi-language', link: '/jobbox/usage-multi-language' },
      { text: 'Currencies', link: '/jobbox/usage-currencies' },
      { text: 'Media - Setup Amazon S3', link: '/jobbox/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/jobbox/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/jobbox/usage-media-wasabi' },
      { text: 'Analytics', link: '/jobbox/usage-analytics' },
    ],
  },
  {
    text: 'Job Board',
    items: [
      { text: 'Company visibility packages', link: '/jobbox/usage-company-visibility' },
      { text: 'Coupons', link: '/jobbox/usage-coupons' },
      { text: 'Job URL format', link: '/jobbox/usage-job-url-format' },
      { text: 'Employer job form', link: '/jobbox/usage-employer-job-form' },
    ],
  },
  {
    text: 'Development',
    items: [
      { text: 'Job Board hooks', link: '/jobbox/developer-job-board-hooks' },
    ],
  },
] satisfies DefaultTheme.SidebarItem[]
