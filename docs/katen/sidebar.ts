import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/katen/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/katen/upgrade' },
    ]
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/katen/installation-requirements' },
          { text: 'Using web interface', link: '/katen/installation-web-interface' },
          { text: 'Using command line', link: '/katen/installation-command-line' },
          { text: 'Using Docker', link: '/katen/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/katen/ssl' },
      { text: 'License', link: '/katen/license' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Setup homepage',  link: '/katen/usage-homepage' },
      { text: 'UI Block',  link: '/katen/usage-ui-block' },
      { text: 'Setup menus',  link: '/katen/usage-menus' },
      { text: 'Setup theme options',  link: '/katen/usage-theme-options' },
      { text: 'Widgets', link: '/katen/usage-widgets' },
      { text: 'Custom CSS/JS', link: '/katen/usage-custom-css-js' },
      { text: 'Translation', link: '/katen/plugin-translation' },
      { text: 'Google Analytics', link: '/katen/usage-analytics' },
      { text: 'Multi-language', link: '/katen/usage-multi-language' },
      { text: 'Media - Setup Amazon S3', link: '/katen/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/katen/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/katen/usage-media-wasabi' },
      { text: 'Setup email', link: '/katen/usage-email' },
      { text: 'Backup', link: '/katen/plugin-backup' },
      { text: 'Newsletter', link: '/katen/usage-newsletter' },
    ],
  }
] satisfies DefaultTheme.SidebarItem[]
