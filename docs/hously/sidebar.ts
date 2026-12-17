import { DefaultTheme } from 'vitepress'

export default [
  { text: 'Overview', link: '/hously/' },
  {
    text: 'Prologue',
    items: [
      { text: 'Upgrade Guide', link: '/hously/upgrade' },
    ],
  },
  {
    text: 'Getting Started',
    items: [
      {
        text: 'Installation',
        items: [
          { text: 'Requirements', link: '/hously/installation-requirements' },
          { text: 'Using web interface', link: '/hously/installation-web-interface' },
          { text: 'Using command line', link: '/hously/installation-command-line' },
          { text: 'Using Docker', link: '/hously/installation-using-docker' },
        ],
      },
      { text: 'SSL', link: '/hously/ssl' },
      { text: 'License', link: '/hously/license' },
      { text: 'API', link: '/hously/api' },
    ],
  },
  {
    text: 'Usage',
    items: [
      { text: 'Theme options', link: '/hously/theme-options' },
      { text: 'Menus', link: '/hously/menus' },
      { text: 'Widgets', link: '/hously/widgets' },
      { text: 'Custom CSS/JS', link: '/hously/usage-custom-css-js' },
      { text: 'Translation', link: '/hously/plugin-translation' },
      { text: 'Real Estate', link: '/hously/real-estate' },
      { text: 'Email', link: '/hously/usage-email' },
      { text: 'Multi-language', link: '/hously/usage-multi-language' },
      { text: 'Media - Setup Amazon S3', link: '/hously/usage-media-s3' },
      { text: 'Media - Setup BunnyCDN', link: '/hously/usage-media-bunnycdn' },
      { text: 'Media - Setup Wasabi', link: '/hously/usage-media-wasabi' },
      { text: 'Analytics', link: '/hously/usage-analytics' },
    ],
  },
] satisfies DefaultTheme.SidebarItem[]
