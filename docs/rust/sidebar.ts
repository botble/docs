import { DefaultTheme } from 'vitepress'

export default [
  {
    text: 'Getting Started',
    items: [
      { text: 'Introduction', link: '/rust/' },
      { text: 'Requirements', link: '/rust/requirements' },
      { text: 'Installation', link: '/rust/installation' },
      { text: 'Running on a server', link: '/rust/deployment' },
      { text: 'Configuration (.env)', link: '/rust/configuration' },
      { text: 'License', link: '/rust/license' },
      { text: 'Updating', link: '/rust/updating' },
      { text: 'Release Notes', link: '/rust/releases' },
    ],
  },
  {
    text: 'Moving from Botble PHP',
    items: [
      { text: 'Migration guide', link: '/rust/migrating-from-php' },
      { text: 'Differences from the PHP edition', link: '/rust/differences-from-php' },
      { text: 'Command reference', link: '/rust/commands' },
    ],
  },
  {
    text: 'Using the CMS',
    items: [
      { text: 'Plugins', link: '/rust/plugins' },
      { text: 'Themes', link: '/rust/themes' },
      { text: 'Backup and restore', link: '/rust/backup' },
      { text: 'Scheduled tasks', link: '/rust/cronjob' },
      { text: 'Sample content and demo mode', link: '/rust/demo-mode' },
    ],
  },
  {
    text: 'Developers',
    items: [
      { text: 'Building from source', link: '/rust/building-from-source' },
      { text: 'Adding a plugin', link: '/rust/plugin-development' },
      { text: 'Adding a theme', link: '/rust/theme-development' },
    ],
  },
  {
    text: 'Help',
    items: [{ text: 'Troubleshooting', link: '/rust/troubleshooting' }],
  },
] satisfies DefaultTheme.SidebarItem[]
