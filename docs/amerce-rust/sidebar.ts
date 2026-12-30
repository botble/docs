import { DefaultTheme } from 'vitepress';

export default [
    {
        text: 'Getting Started',
        items: [
            { text: 'Introduction', link: '/amerce-rust/' },
            { text: 'Requirements', link: '/amerce-rust/requirements' },
            { text: 'Installation', link: '/amerce-rust/installation' },
            { text: 'Set up your shop', link: '/amerce-rust/shop-setup' },
            { text: 'Running on a server', link: '/amerce-rust/deployment' },
            { text: 'Configuration (.env)', link: '/amerce-rust/configuration' },
            { text: 'License', link: '/amerce-rust/license' },
            { text: 'Updating', link: '/amerce-rust/updating' },
            { text: 'Release Notes', link: '/amerce-rust/releases' },
        ],
    },
    {
        text: 'Running your shop',
        items: [
            { text: 'Presets', link: '/amerce-rust/presets' },
            { text: 'Payments', link: '/amerce-rust/payments' },
            { text: 'Shipping', link: '/amerce-rust/shipping' },
            { text: 'Orders, returns and refunds', link: '/amerce-rust/orders' },
            { text: 'Invoices and labels', link: '/amerce-rust/invoices' },
            { text: 'Import and export', link: '/amerce-rust/import-export' },
            { text: 'Marketplace', link: '/amerce-rust/marketplace' },
        ],
    },
    {
        text: 'Moving from PHP Amerce',
        items: [
            { text: 'Migration guide', link: '/amerce-rust/migrating-from-php' },
            { text: 'Differences from PHP Amerce', link: '/amerce-rust/differences-from-php' },
            { text: 'Command reference', link: '/amerce-rust/commands' },
        ],
    },
    {
        text: 'Site and server',
        items: [
            { text: 'Plugins', link: '/amerce-rust/plugins' },
            { text: 'Theme', link: '/amerce-rust/themes' },
            { text: 'Backup and restore', link: '/amerce-rust/backup' },
            { text: 'Scheduled tasks', link: '/amerce-rust/cronjob' },
            { text: 'Sample shops and demo mode', link: '/amerce-rust/demo-mode' },
        ],
    },
    {
        text: 'Developers',
        items: [
            { text: 'REST API', link: '/amerce-rust/api' },
            { text: 'Building from source', link: '/amerce-rust/building-from-source' },
            { text: 'Adding a plugin', link: '/amerce-rust/plugin-development' },
            { text: 'Changing or adding a theme', link: '/amerce-rust/theme-development' },
        ],
    },
    {
        text: 'Help',
        items: [{ text: 'Troubleshooting', link: '/amerce-rust/troubleshooting' }],
    },
] satisfies DefaultTheme.SidebarItem[];
