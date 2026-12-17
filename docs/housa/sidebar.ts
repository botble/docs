import { DefaultTheme } from 'vitepress'

export default [
    { text: 'Overview', link: '/housa/' },
    {
        text: 'Prologue',
        items: [
            { text: 'Upgrade Guide', link: '/housa/upgrade' },
        ],
    },
    {
        text: 'Getting Started',
        items: [
            {
                text: 'Installation',
                items: [
                    { text: 'Requirements', link: '/housa/installation-requirements' },
                    { text: 'Using web interface', link: '/housa/installation-web-interface' },
                    { text: 'Using command line', link: '/housa/installation-command-line' },
                    { text: 'Using Docker', link: '/housa/installation-using-docker' },
                ],
            },
            { text: 'SSL', link: '/housa/ssl' },
            { text: 'License', link: '/housa/license' },
        ],
    },
    {
        text: 'Usage',
        items: [
            { text: 'Homepage', link: '/housa/usage-homepage' },
            { text: 'Theme Options', link: '/housa/usage-theme-options' },
            { text: 'Menu', link: '/housa/usage-menu' },
            { text: 'Widgets', link: '/housa/usage-widgets' },
            { text: 'Custom CSS/JS', link: '/housa/usage-custom-css-js' },
            { text: 'Translation', link: '/housa/plugin-translation' },
            { text: 'Multi-language', link: '/housa/usage-multi-language' },
            { text: 'Real Estate', link: '/housa/real-estate' },
            { text: 'Google Analytics', link: '/housa/usage-analytics' },
            { text: 'Media - Setup Amazon S3', link: '/housa/usage-media-s3' },
            { text: 'Media - Setup BunnyCDN', link: '/housa/usage-media-bunnycdn' },
            { text: 'Media - Setup Wasabi', link: '/housa/usage-media-wasabi' },
            { text: 'Setup email', link: '/housa/usage-email' },
            { text: 'Setup social login', link: '/housa/usage-social-login' },
            { text: 'Setup cronjob', link: '/housa/cronjob' },
        ],
    },
] satisfies DefaultTheme.SidebarItem[]
