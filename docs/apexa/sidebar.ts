import { DefaultTheme } from 'vitepress'

export default [
    { text: 'Overview', link: '/apexa/' },
    {
        text: 'Prologue',
        items: [
            { text: 'Upgrade Guide', link: '/apexa/upgrade' },
        ]
    },
    {
        text: 'Getting Started',
        items: [
            {
                text: 'Installation',
                items: [
                    { text: 'Requirements', link: '/apexa/installation-requirements' },
                    { text: 'Using web interface', link: '/apexa/installation-web-interface' },
                    { text: 'Using command line', link: '/apexa/installation-command-line' },
                    { text: 'Using Docker', link: '/apexa/installation-using-docker' },
                ],
            },
            { text: 'SSL', link: '/apexa/ssl' },
            { text: 'License', link: '/apexa/license' },
        ],
    },
    {
        text: 'Usage',
        items: [
            { text: 'Setup homepage',  link: '/apexa/usage-homepage' },
            { text: 'UI Block',  link: '/apexa/usage-ui-block' },
            { text: 'Setup menus',  link: '/apexa/usage-menus' },
            { text: 'Setup theme options',  link: '/apexa/usage-theme-options' },
            { text: 'Widgets', link: '/apexa/usage-widgets' },
            { text: 'Custom CSS/JS', link: '/apexa/usage-custom-css-js' },
            { text: 'Translation', link: '/apexa/plugin-translation' },
            { text: 'Multi-language', link: '/apexa/usage-multi-language' },
            { text: 'Google Analytics', link: '/apexa/usage-analytics' },
            { text: 'Media - Setup Amazon S3', link: '/apexa/usage-media-s3' },
            { text: 'Media - Setup BunnyCDN', link: '/apexa/usage-media-bunnycdn' },
            { text: 'Media - Setup Wasabi', link: '/apexa/usage-media-wasabi' },
            { text: 'Setup email', link: '/apexa/usage-email' },
            { text: 'Setup cronjob', link: '/apexa/cronjob' },
            { text: 'Newsletter', link: '/apexa/usage-newsletter' },
        ],
    },
] satisfies DefaultTheme.SidebarItem[]
