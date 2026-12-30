import { DefaultTheme } from 'vitepress';

export default [
    {
        text: 'Getting Started',
        items: [
            { text: 'Introduction', link: '/martfury-rust/' },
            { text: 'Requirements', link: '/martfury-rust/requirements' },
            { text: 'Installation', link: '/martfury-rust/installation' },
            { text: 'Set up your shop', link: '/martfury-rust/shop-setup' },
            { text: 'Running on a server', link: '/martfury-rust/deployment' },
            { text: 'Configuration (.env)', link: '/martfury-rust/configuration' },
            { text: 'License', link: '/martfury-rust/license' },
            { text: 'Updating', link: '/martfury-rust/updating' },
            { text: 'Release Notes', link: '/martfury-rust/releases' },
        ],
    },
    {
        text: 'Running your shop',
        items: [
            { text: 'Presets', link: '/martfury-rust/presets' },
            { text: 'Payments', link: '/martfury-rust/payments' },
            { text: 'Shipping', link: '/martfury-rust/shipping' },
            { text: 'Orders, returns and refunds', link: '/martfury-rust/orders' },
            { text: 'Invoices and labels', link: '/martfury-rust/invoices' },
            { text: 'Import and export', link: '/martfury-rust/import-export' },
            { text: 'Marketplace', link: '/martfury-rust/marketplace' },
        ],
    },
    {
        text: 'Moving from PHP Martfury',
        items: [
            { text: 'Migration guide', link: '/martfury-rust/migrating-from-php' },
            { text: 'Differences from PHP Martfury', link: '/martfury-rust/differences-from-php' },
            { text: 'Command reference', link: '/martfury-rust/commands' },
        ],
    },
    {
        text: 'Site and server',
        items: [
            { text: 'Plugins', link: '/martfury-rust/plugins' },
            { text: 'Theme', link: '/martfury-rust/themes' },
            { text: 'Backup and restore', link: '/martfury-rust/backup' },
            { text: 'Scheduled tasks', link: '/martfury-rust/cronjob' },
            { text: 'Sample shops and demo mode', link: '/martfury-rust/demo-mode' },
        ],
    },
    {
        text: 'Developers',
        items: [
            { text: 'REST API', link: '/martfury-rust/api' },
            { text: 'Building from source', link: '/martfury-rust/building-from-source' },
            { text: 'Adding a plugin', link: '/martfury-rust/plugin-development' },
            { text: 'Changing or adding a theme', link: '/martfury-rust/theme-development' },
        ],
    },
    {
        text: 'Help',
        items: [{ text: 'Troubleshooting', link: '/martfury-rust/troubleshooting' }],
    },
] satisfies DefaultTheme.SidebarItem[];
