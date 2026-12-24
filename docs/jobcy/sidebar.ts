import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/jobcy/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/jobcy/upgrade' },
    ],
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/jobcy/installation-requirements' },
          { text: 'Using web interface', link: '/jobcy/installation-web-interface' },
          { text: 'Using command line', link: '/jobcy/installation-command-line' },
          { text: 'Using Docker', link: '/jobcy/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/jobcy/ssl' },
      { text: 'License', link: '/jobcy/license' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Setup homepage', link: '/jobcy/usage-homepage' },
      { text: 'Setup logo & favicon', link: '/jobcy/usage-logo-favicon' },
      { text: 'Menu', link: '/jobcy/usage-menu' },
      { text: 'Theme options', link: '/jobcy/usage-theme-options' },
      { text: 'Widgets', link: '/jobcy/usage-widgets' },
      { text: 'Custom CSS/JS', link: '/jobcy/usage-custom-css-js' },
      { text: 'Translation', link: '/jobcy/plugin-translation' },
      { text: 'Multi-language', link: '/jobcy/usage-multi-language' },
      { text: 'Currencies', link: '/jobcy/usage-currencies' },
      { text: 'Google Analytics', link: '/jobcy/usage-analytics' },
      { text: 'Media - Setup Amazon S3', link: '/jobcy/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/jobcy/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/jobcy/usage-media-wasabi' },
      { text: 'Setup email', link: '/jobcy/usage-email' },
      { text: 'Backup', link: '/jobcy/plugin-backup' },
      { text: 'Setup social login', link: '/jobcy/usage-social-login' },
      { text: 'Setup cronjob', link: '/jobcy/cronjob' },
      { text: 'Newsletter', link: '/jobcy/usage-newsletter' },
    ],
  },
  {
    text: 'Job Board',
    items: [
      { text: 'Company visibility packages', link: '/jobcy/usage-company-visibility' },
      { text: 'Coupons', link: '/jobcy/usage-coupons' },
      { text: 'Job URL format', link: '/jobcy/usage-job-url-format' },
      { text: 'Employer job form', link: '/jobcy/usage-employer-job-form' },
    ],
  },
  {
    text: 'Development',
    items: [
      { text: 'Rename theme', link: '/jobcy/theme-rename' },
      { text: 'API', link: '/jobcy/api' },
      { text: 'Job Board hooks', link: '/jobcy/developer-job-board-hooks' },
    ]
  }
] satisfies DefaultTheme.SidebarItem[];
