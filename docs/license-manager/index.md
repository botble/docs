# License Manager

A self-hosted license management system for software products. Protect your software with license activation, verification, and update delivery. Works with **any programming language or framework** — PHP, Laravel, WordPress, Node.js, Python, Django, .NET, Java, Ruby on Rails, and more.

## Live Demo

- **Admin Panel:** [https://license-manager.botble.com](https://license-manager.botble.com)
- **API Playground:** [https://license-app-demo.botble.com](https://license-app-demo.botble.com)
- **Credentials:** `admin` / `12345678`

## For Developers

Integrate license protection into your software:

| Guide | Description |
|-------|-------------|
| [Quick Start](quick-start.md) | Add licensing to your app in 5 minutes |
| [Integration Examples](examples.md) | Ready-to-use code for PHP, Laravel, WordPress, .NET, Java, Python, Django, Node.js & Rails |
| [Integration Guide](integration.md) | Detailed implementation patterns and examples |
| [API Reference](api.md) | All API endpoints with request/response examples |
| [Demo Playground](demo-playground.md) | Test API calls interactively |
| [Webhooks](webhooks.md) | Get notified of license events |

### How It Works

```
┌─────────────────┐                    ┌──────────────────┐
│   Your App      │                    │  License Manager │
│                 │   1. activate()    │     Server       │
│  User enters    │ ──────────────────►│                  │
│  license code   │ ◄────────────────── │  Returns token   │
│                 │   encrypted token   │                  │
│  Store token    │                    │                  │
│  locally        │   2. verify()      │                  │
│                 │ ──────────────────►│  Checks:         │
│  On every       │ ◄────────────────── │  - domain/IP     │
│  app start      │   valid/invalid    │  - expiration    │
│                 │                    │  - blocked       │
│  If invalid:    │   3. deactivate()  │                  │
│  block access   │ ──────────────────►│  Frees slot      │
└─────────────────┘                    └──────────────────┘
```

### Quick Example (PHP)

```php
// Initialize
$client = new LicenseClient($apiKey, $serverUrl, $productId);

// Activate (user does this once)
$result = $client->activate($licenseCode, $clientName);
file_put_contents('license.dat', $result['lic_response']);

// Verify (on every app start)
$result = $client->verify(file_get_contents('license.dat'));
if (!$result['is_active']) {
    die('License invalid. Please activate.');
}
```

[Get started →](quick-start.md)

## For Server Admins

Set up your own License Manager server:

| Guide | Description |
|-------|-------------|
| [Requirements](installation-requirements.md) | Server requirements |
| [Install via Web](installation-web-interface.md) | Browser-based installation |
| [Install via CLI](installation-command-line.md) | Command line installation |
| [Cronjob](cronjob.md) | Scheduled tasks setup |
| [Commands](commands.md) | Artisan commands |

## Features

- **License Types** - Your own type labels, such as Regular, Extended or Trial
- **Multi-Activation** - Allow licenses on multiple domains/IPs
- **Domain & IP Validation** - Secure activation verification
- **Update Delivery** - Serve software updates to licensed users
- **Customer Portal** - Self-service license management
- **Envato Integration** - Verify Envato purchase codes
- **Gumroad Integration** - Verify [Gumroad](gumroad-integration.md) license keys
- **Lemon Squeezy Integration** - Auto-generate licenses from Lemon Squeezy purchases (webhook)
- **Signed Updates** - Ed25519-signed update archives and SHA-256 checksums ([Update Integrity](update-integrity.md))
- **Webhooks** - Real-time event notifications
- **REST API** - Full programmatic access
- **Platform Agnostic** - Integrate with any language: PHP, Python, Node.js, .NET, Java, Ruby, and more

## Support

- **Documentation:** You're reading it!
- **Demo:** [license-manager.botble.com](https://license-manager.botble.com)
- **Botble Team:** [botble.com](https://botble.com)
