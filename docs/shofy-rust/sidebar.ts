import { DefaultTheme } from 'vitepress';

export default [
    {
        text: 'Getting Started',
        items: [
            { text: 'Introduction', link: '/shofy-rust/' },
            { text: 'Requirements', link: '/shofy-rust/requirements' },
            { text: 'Installation', link: '/shofy-rust/installation' },
            { text: 'Set up your shop', link: '/shofy-rust/shop-setup' },
            { text: 'Running on a server', link: '/shofy-rust/deployment' },
            { text: 'Configuration (.env)', link: '/shofy-rust/configuration' },
            { text: 'License', link: '/shofy-rust/license' },
            { text: 'Updating', link: '/shofy-rust/updating' },
            { text: 'Release Notes', link: '/shofy-rust/releases' },
        ],
    },
    {
        text: 'Running your shop',
        items: [
            { text: 'Presets', link: '/shofy-rust/presets' },
            { text: 'Payments', link: '/shofy-rust/payments' },
            { text: 'Shipping', link: '/shofy-rust/shipping' },
            { text: 'Orders, returns and refunds', link: '/shofy-rust/orders' },
            { text: 'Invoices and labels', link: '/shofy-rust/invoices' },
            { text: 'Import and export', link: '/shofy-rust/import-export' },
            { text: 'Marketplace', link: '/shofy-rust/marketplace' },
        ],
    },
    {
        text: 'Moving from PHP Shofy',
        items: [
            { text: 'Migration guide', link: '/shofy-rust/migrating-from-php' },
            { text: 'Differences from PHP Shofy', link: '/shofy-rust/differences-from-php' },
            { text: 'Command reference', link: '/shofy-rust/commands' },
        ],
    },
    {
        text: 'Site and server',
        items: [
            { text: 'Plugins', link: '/shofy-rust/plugins' },
            { text: 'Theme', link: '/shofy-rust/themes' },
            { text: 'Backup and restore', link: '/shofy-rust/backup' },
            { text: 'Scheduled tasks', link: '/shofy-rust/cronjob' },
            { text: 'Sample shops and demo mode', link: '/shofy-rust/demo-mode' },
        ],
    },
    {
        text: 'Developers',
        items: [
            { text: 'REST API', link: '/shofy-rust/api' },
            { text: 'Building from source', link: '/shofy-rust/building-from-source' },
            { text: 'Adding a plugin', link: '/shofy-rust/plugin-development' },
            { text: 'Changing or adding a theme', link: '/shofy-rust/theme-development' },
        ],
    },
    {
        text: 'Help',
        items: [{ text: 'Troubleshooting', link: '/shofy-rust/troubleshooting' }],
    },
] satisfies DefaultTheme.SidebarItem[];
