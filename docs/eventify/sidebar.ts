import { DefaultTheme } from 'vitepress'

export default [
  { text: "Overview", link: "/eventify/" },
  {
    text: "Prologue",
    items: [
      { text: "Upgrade Guide", link: "/eventify/upgrade" },
    ],
  },
  {
    text: "Getting Started",
    items: [
      {
        text: "Installation",
        items: [
          { text: "Requirements", link: "/eventify/installation-requirements" },
          {
            text: "Using web interface",
            link: "/eventify/installation-web-interface",
          },
          {
            text: "Using command line",
            link: "/eventify/installation-command-line",
          },
          { text: "Using Docker", link: "/eventify/installation-using-docker" },
        ],
      },
      { text: "SSL", link: "/eventify/ssl" },
      { text: "License", link: "/eventify/license" },
    ],
  },
  {
    text: "Usage",
    items: [
      { text: "Setup homepage", link: "/eventify/usage-homepage" },
      { text: "Event booking", link: "/eventify/usage-event-booking" },
      { text: "UI Block", link: "/eventify/usage-ui-block" },
      { text: "Setup menus", link: "/eventify/usage-menus" },
      { text: "Setup theme options", link: "/eventify/usage-theme-options" },
      { text: "Widgets", link: "/eventify/usage-widgets" },
      { text: "Custom CSS/JS", link: "/eventify/usage-custom-css-js" },
      { text: "Translation", link: "/eventify/plugin-translation" },
      { text: "Google Analytics", link: "/eventify/usage-analytics" },
      { text: "Multi-language", link: "/eventify/usage-multi-language" },
      { text: "Media - Setup Amazon S3", link: "/eventify/usage-media-s3" },
      {
        text: "Media - Setup BunnyCDN",
        link: "/eventify/usage-media-bunnycdn",
      },
      { text: "Media - Setup Wasabi", link: "/eventify/usage-media-wasabi" },
      { text: "Setup email", link: "/eventify/usage-email" },
      { text: "Backup", link: "/eventify/plugin-backup" },
      { text: "Newsletter", link: "/eventify/usage-newsletter" },
    ],
  },
] satisfies DefaultTheme.SidebarItem[]
